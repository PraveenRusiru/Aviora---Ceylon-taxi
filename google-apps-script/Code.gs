// ================================================================
// CEYLON TAXI - GOOGLE SHEETS BOOKING HANDLER
// ================================================================
// Sheet ID: 1CcMU2ye1y-l5cbbuvV_yC6Ct5P49iX9NUIDLhmxQgOI
// Sheet Tab Name: Aviora Ceylon Taxi
// ================================================================

const SHEET_ID = '1CcMU2ye1y-l5cbbuvV_yC6Ct5P49iX9NUIDLhmxQgOI';  
const SHEET_NAME = 'Aviora Ceylon Taxi';

// Handle GET (Health check & status)
function doGet(e) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Fetch values safely if sheet exists
    const rowCount = sheet ? sheet.getLastRow() : 0;
    return createResponse(true, 'Ceylon Taxi Booking API is active. Total rows: ' + rowCount);
  } catch (err) {
    return createResponse(false, 'Failed to connect to sheet: ' + err.toString());
  }
}

// Main POST handler
function doPost(e) {
  try {
    // 1. Verify incoming payload exists
    if (!e || (!e.postData && !e.parameter)) {
      return createResponse(false, 'No payload provided');
    }

    // 2. Parse JSON payload (supports application/json and text/plain)
    let data;
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseError) {
        data = e.parameter || {};
      }
    } else {
      data = e.parameter || {};
    }

    // 3. Extract and normalize form values flexibly
    const pickupLoc = String(data.pickupLocation || data.pickup || data.pickup_location || data.pickupAddress || data.from || '').trim();
    const dropoffLoc = String(data.dropoffLocation || data.dropoff || data.dropoff_location || data.dropoffAddress || data.to || '').trim();
    const waypointLoc = String(data.waypoint || data.via || '').trim();
    const pickupDateVal = String(data.pickupDate || data.date || data.pickup_date || '').trim();
    const pickupTimeVal = String(data.pickupTime || data.time || data.pickup_time || '').trim();
    const vehicleVal = String(data.vehicleType || data.vehicle || data.carType || '').trim();
    const rawPhone = data.whatsappNumber || data.contactNumber || data.phone || data.whatsapp || '';
    const phoneNumber = String(rawPhone).trim();

    // 4. Validate required fields
    if (!pickupLoc) {
      return createResponse(false, 'Missing required field: Pickup Location');
    }
    if (!dropoffLoc) {
      return createResponse(false, 'Missing required field: Drop-off Location');
    }
    if (!pickupDateVal) {
      return createResponse(false, 'Missing required field: Pickup Date');
    }
    if (!pickupTimeVal) {
      return createResponse(false, 'Missing required field: Pickup Time');
    }
    if (!vehicleVal) {
      return createResponse(false, 'Missing required field: Vehicle Type');
    }
    if (!phoneNumber) {
      return createResponse(false, 'Missing required field: WhatsApp / Phone Number');
    }

    // 5. Access or initialize spreadsheet & sheet tab
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // 6. Setup headers if new or empty sheet
    const defaultHeaders = [
      'Timestamp',
      'Pickup Location',
      'Drop-off Location',
      'Waypoint',
      'Date',
      'Time',
      'Adults',
      'Children',
      'Luggage',
      'WhatsApp / Phone',
      'Email',
      'Vehicle Type',
      'Special Requests / Notes'
    ];

    let headerRow = [];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(defaultHeaders);
      
      // Style header row (Dark luxury green: #1c3533)
      const headerRange = sheet.getRange(1, 1, 1, defaultHeaders.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#1c3533');
      headerRange.setFontColor('#ffffff');
      headerRange.setHorizontalAlignment('center');
      sheet.setFrozenRows(1);
      headerRow = defaultHeaders;
    } else {
      headerRow = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
      
      // Check if 'Luggage' exists in headers; if not, auto-insert column after Children
      const hasLuggage = headerRow.some(function(h) { return /luggage|bag/i.test(String(h)); });
      if (!hasLuggage) {
        let insertAfterIdx = -1;
        for (let i = 0; i < headerRow.length; i++) {
          if (/children|child|adults|adult/i.test(String(headerRow[i]))) {
            insertAfterIdx = i;
          }
        }
        if (insertAfterIdx !== -1) {
          sheet.insertColumnAfter(insertAfterIdx + 1);
          const newCol = insertAfterIdx + 2;
          sheet.getRange(1, newCol).setValue('Luggage')
            .setFontWeight('bold')
            .setBackground('#1c3533')
            .setFontColor('#ffffff')
            .setHorizontalAlignment('center');
        } else {
          const newCol = sheet.getLastColumn() + 1;
          sheet.getRange(1, newCol).setValue('Luggage')
            .setFontWeight('bold')
            .setBackground('#1c3533')
            .setFontColor('#ffffff')
            .setHorizontalAlignment('center');
        }
        headerRow = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      }
    }

    // Ensure WhatsApp / Phone column is formatted as Plain Text
    // so leading '+' and spaces are never stripped or treated as mathematical formulas
    let phoneColIndex = -1;
    for (let i = 0; i < headerRow.length; i++) {
      if (/phone|whatsapp/i.test(String(headerRow[i]))) {
        phoneColIndex = i + 1;
        break;
      }
    }
    if (phoneColIndex > 0) {
      sheet.getRange(2, phoneColIndex, Math.max(sheet.getMaxRows() - 1, 1), 1).setNumberFormat('@');
    }

    // 7. Format timestamp in Sri Lanka Time (Asia/Colombo)
    const timestamp = Utilities.formatDate(new Date(), 'Asia/Colombo', 'yyyy-MM-dd HH:mm:ss');

    // 8. Format phone number:
    // Ensure phone number never triggers formula parse error (#ERROR!)
    const cleanPhone = phoneNumber.replace(/^['"]|['"]$/g, '').trim();
    const safePhone = cleanPhone.startsWith('=') ? cleanPhone : '="' + cleanPhone.replace(/"/g, '""') + '"';

    // Extract luggage & notes values
    const rawLuggage = data.luggage !== undefined && data.luggage !== null && String(data.luggage).trim() !== '' 
      ? String(data.luggage).trim() 
      : '1';
    const luggageStr = rawLuggage === '0' ? '0 (Hand luggage)' : rawLuggage + ' Bag' + (Number(rawLuggage) > 1 ? 's' : '');
    const notes = String(data.specialRequests || data.notes || '').trim();

    // 9. Construct row data matching headers dynamically
    const row = headerRow.map(function(header) {
      const h = String(header).toLowerCase().trim();
      if (h.includes('timestamp')) return timestamp;
      if (h.includes('pickup') || h.includes('pick-up') || h.includes('from') || h.includes('origin') || h.includes('start')) return pickupLoc;
      if (h.includes('drop') || h.includes('destination') || h.includes('to')) return dropoffLoc;
      if (h.includes('waypoint') || h.includes('via') || h.includes('stop')) return waypointLoc;
      if (h.includes('date')) return pickupDateVal;
      if (h.includes('time')) return pickupTimeVal;
      if (h.includes('adult')) return data.adults !== undefined && data.adults !== null ? Number(data.adults) : 1;
      if (h.includes('child')) return data.children !== undefined && data.children !== null ? Number(data.children) : 0;
      if (h.includes('luggage') || h.includes('bag')) return luggageStr;
      if (h.includes('phone') || h.includes('whatsapp') || h.includes('contact')) return safePhone;
      if (h.includes('email')) return String(data.email || '').trim();
      if (h.includes('vehicle') || h.includes('car')) return vehicleVal;
      if (h.includes('request') || h.includes('note') || h.includes('comment')) return notes;
      return '';
    });

    // 10. Append row to sheet
    sheet.appendRow(row);

    // Explicitly set Plain Text format and clean value on the newly appended phone cell
    const newRowIndex = sheet.getLastRow();
    if (phoneColIndex > 0) {
      try {
        const phoneCell = sheet.getRange(newRowIndex, phoneColIndex);
        phoneCell.setNumberFormat('@');
        phoneCell.setValue(cleanPhone);
      } catch (phoneErr) {
        // Fallback already satisfied by safePhone
      }
    }

    // Auto-fit column widths for clear readability
    sheet.autoResizeColumns(1, headerRow.length);

    return createResponse(true, 'Booking successfully saved to Google Sheets', {
      row: sheet.getLastRow(),
      savedNumber: phoneNumber
    });

  } catch (error) {
    return createResponse(false, 'Server Error: ' + error.toString());
  }
}

// Unified response builder (JSON)
function createResponse(success, message, extraData) {
  var payload = {
    success: success,
    message: message,
    timestamp: new Date().toISOString()
  };

  if (extraData && typeof extraData === 'object') {
    for (var key in extraData) {
      if (extraData.hasOwnProperty(key)) {
        payload[key] = extraData[key];
      }
    }
  }

  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

// ================================================================
// TEST FUNCTION
// Run this function directly inside the Apps Script Editor to test!
// ================================================================
function testBooking() {
  const mockEvent = {
    postData: {
      contents: JSON.stringify({
        pickupLocation: 'Bandaranaike International Airport (CMB)',
        dropoffLocation: 'Kandy City Center',
        waypoint: 'Pinnawala Elephant Orphanage',
        pickupDate: '2026-09-25',
        pickupTime: '08:30',
        adults: 2,
        children: 1,
        luggage: '2',
        vehicleType: 'sedan',
        whatsappNumber: '+94 77 123 4567',
        contactNumber: '+94 77 123 4567',
        email: 'traveler@example.com',
        notes: 'Flight UL 504. Child baby seat requested please',
        specialRequests: 'Flight UL 504. Child baby seat requested please'
      })
    }
  };

  const result = doPost(mockEvent);
  Logger.log('Response content: ' + result.getContent());
}

