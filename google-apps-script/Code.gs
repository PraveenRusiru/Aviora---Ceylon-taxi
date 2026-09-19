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

    // 3. Extract and normalize phone / WhatsApp number
    // Accepts whatsappNumber, contactNumber, phone, whatsapp
    const rawPhone = data.whatsappNumber || data.contactNumber || data.phone || data.whatsapp || '';
    const phoneNumber = String(rawPhone).trim();

    // 4. Validate required fields
    const requiredFields = [
      { key: 'pickupLocation', label: 'Pickup Location' },
      { key: 'dropoffLocation', label: 'Drop-off Location' },
      { key: 'pickupDate', label: 'Pickup Date' },
      { key: 'pickupTime', label: 'Pickup Time' },
      { key: 'vehicleType', label: 'Vehicle Type' }
    ];

    for (var i = 0; i < requiredFields.length; i++) {
      var item = requiredFields[i];
      var val = data[item.key];
      if (val === undefined || val === null || (typeof val === 'string' && val.trim() === '')) {
        return createResponse(false, 'Missing required field: ' + item.label);
      }
    }

    // Explicitly validate phone / WhatsApp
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
    const headers = [
      'Timestamp',
      'Pickup Location',
      'Drop-off Location',
      'Waypoint',
      'Date',
      'Time',
      'Adults',
      'Children',
      'WhatsApp / Phone',
      'Email',
      'Vehicle Type',
      'Special Requests'
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      
      // Style header row (Dark luxury green: #1c3533)
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#1c3533');
      headerRange.setFontColor('#ffffff');
      headerRange.setHorizontalAlignment('center');
      sheet.setFrozenRows(1);
    }

    // Ensure WhatsApp / Phone column (Col 9) is formatted as Plain Text
    // so leading '+' and spaces are never stripped or treated as mathematical formulas
    const phoneColIndex = 9;
    const lastRow = sheet.getLastRow();
    if (lastRow >= 1) {
      sheet.getRange(2, phoneColIndex, Math.max(sheet.getMaxRows() - 1, 1), 1).setNumberFormat('@');
    }

    // 7. Format timestamp in Sri Lanka Time (Asia/Colombo)
    const timestamp = Utilities.formatDate(new Date(), 'Asia/Colombo', 'yyyy-MM-dd HH:mm:ss');

    // 8. Format phone number:
    // Prepending a single quote (') tells Google Sheets to treat the value as text,
    // preserving leading + (e.g. +94 77 123 4567) without causing formula errors (#ERROR!)
    const safePhone = phoneNumber.startsWith("'") ? phoneNumber : "'" + phoneNumber;

    // 9. Construct row data
    const row = [
      timestamp,
      String(data.pickupLocation || '').trim(),
      String(data.dropoffLocation || '').trim(),
      String(data.waypoint || '').trim(),
      String(data.pickupDate || '').trim(),
      String(data.pickupTime || '').trim(),
      data.adults !== undefined && data.adults !== null ? Number(data.adults) : 1,
      data.children !== undefined && data.children !== null ? Number(data.children) : 0,
      safePhone,
      String(data.email || '').trim(),
      String(data.vehicleType || '').trim(),
      String(data.specialRequests || '').trim()
    ];

    // 10. Append row to sheet
    sheet.appendRow(row);

    // Auto-fit column widths for clear readability
    sheet.autoResizeColumns(1, headers.length);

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
        vehicleType: 'sedan',
        whatsappNumber: '+94 77 123 4567',
        contactNumber: '+94 77 123 4567',
        email: 'traveler@example.com',
        specialRequests: 'Child seat requested please'
      })
    }
  };

  const result = doPost(mockEvent);
  Logger.log('Response content: ' + result.getContent());
}

