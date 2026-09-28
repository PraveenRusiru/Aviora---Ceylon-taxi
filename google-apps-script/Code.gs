// ================================================================
// CEYLON TAXI - GOOGLE SHEETS BOOKING HANDLER
// ================================================================
// Sheet ID: 1CcMU2ye1y-l5cbbuvV_yC6Ct5P49iX9NUIDLhmxQgOI
// Sheet Tab Name: Aviora Ceylon Taxi
// ================================================================

const SHEET_ID = '1CcMU2ye1y-l5cbbuvV_yC6Ct5P49iX9NUIDLhmxQgOI';  
const SHEET_NAME = 'Aviora Ceylon Taxi';

// Helper to safely obtain spreadsheet instance (bound or via ID)
function getSpreadsheet() {
  try {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) return active;
  } catch (e) {
    // Not container bound
  }

  if (SHEET_ID && String(SHEET_ID).trim() !== '') {
    try {
      return SpreadsheetApp.openById(String(SHEET_ID).trim());
    } catch (e) {
      console.warn('Error opening sheet by ID: ' + e.message);
    }
  }

  throw new Error('Spreadsheet access failed. Please ensure the script is attached to a Google Sheet or has a valid SHEET_ID.');
}

// Handle GET (Health check & status)
function doGet(e) {
  try {
    const ss = getSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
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
    let data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseError) {
        data = e.parameter || {};
      }
    } else {
      data = e.parameter || {};
    }

    // 3. Extract form values with aliases
    const pickupLoc = String(
      data.pickupLocation ||
      data.pickup_location ||
      data.pickup ||
      data.pickupAddress ||
      data.from ||
      data.origin ||
      ''
    ).trim();

    const dropoffLoc = String(
      data.dropoffLocation ||
      data.dropoff_location ||
      data.dropoff ||
      data.dropoffAddress ||
      data.to ||
      data.destination ||
      ''
    ).trim();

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

    // 5. Access spreadsheet & sheet tab
    const ss = getSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.getSheetByName('Sheet1') || ss.getSheets()[0] || ss.insertSheet(SHEET_NAME);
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
    let phoneColIndex = -1;
    for (let i = 0; i < headerRow.length; i++) {
      if (/phone|whatsapp|contact/i.test(String(headerRow[i]))) {
        phoneColIndex = i + 1;
        break;
      }
    }
    if (phoneColIndex > 0) {
      sheet.getRange(2, phoneColIndex, Math.max(sheet.getMaxRows() - 1, 1), 1).setNumberFormat('@');
    }

    // 7. Format timestamp in Sri Lanka Time (Asia/Colombo)
    const timestamp = Utilities.formatDate(new Date(), 'Asia/Colombo', 'yyyy-MM-dd HH:mm:ss');

    // 8. Format phone number safely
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
      if (/timestamp|time_stamp|date_time/i.test(h)) return timestamp;
      if (/pickup|pick-up|pick_up|from|origin|start/i.test(h)) return pickupLoc;
      if (/drop|destination|to|end/i.test(h)) return dropoffLoc;
      if (/waypoint|via|stop/i.test(h)) return waypointLoc;
      if (/date/i.test(h)) return pickupDateVal;
      if (/time/i.test(h)) return pickupTimeVal;
      if (/adult/i.test(h)) return data.adults !== undefined && data.adults !== null ? Number(data.adults) : 1;
      if (/child/i.test(h)) return data.children !== undefined && data.children !== null ? Number(data.children) : 0;
      if (/luggage|bag/i.test(h)) return luggageStr;
      if (/phone|whatsapp|contact|mobile/i.test(h)) return safePhone;
      if (/email/i.test(h)) return String(data.email || '').trim();
      if (/vehicle|car/i.test(h)) return vehicleVal;
      if (/request|note|comment/i.test(h)) return notes;
      return '';
    });

    // 10. Append row to sheet
    sheet.appendRow(row);

    // Explicitly set Plain Text format on phone cell
    const newRowIndex = sheet.getLastRow();
    if (phoneColIndex > 0) {
      try {
        const phoneCell = sheet.getRange(newRowIndex, phoneColIndex);
        phoneCell.setNumberFormat('@');
        phoneCell.setValue(cleanPhone);
      } catch (phoneErr) {
        // Fallback satisfied by safePhone
      }
    }

    // Auto-fit column widths
    try {
      sheet.autoResizeColumns(1, headerRow.length);
    } catch (resizeErr) {
      // Ignored if headless
    }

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
