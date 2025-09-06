#BariHishab – Full App Documentation (Updated with Total Bill)

1. Overview

BariHishab is a React Native mobile application designed to track and manage house-related expenses such as rent, service charges, electricity bills, and gas bills. The app provides simple CRUD (Create, Read, Update, Delete) functionality with data persistence using local storage (via AsyncStorage or similar).

2. App Pages
2.1 Create/Edit Page

This page is used to add new records or update existing records.

Fields & Input Details:

House Rent Date → Date Picker

Rent Amount → Numeric Input

Service Charge → Numeric Input

Service Charge Date → Date Picker

Current Bill Amount (composite field):

Unit Price → Numeric Input

Demand Charge → Numeric Input

VAT → Numeric Input

Total Bill → Auto-calculated field → Unit Price + Demand Charge + VAT (read-only)

Current Bill Date (Range) → Two Date Pickers:

From Date

To Date

Current Unit (auto-calculated field):

Past Reading → Numeric Input

Present Reading → Numeric Input

Total Reading = Present Reading – Past Reading (auto-calculated, read-only)

Gas Bill Amount → Numeric Input

Gas Bill Company Name → Dropdown (opens as modal):

Options: Titas Gas, Bakhrabad Gas, Jalalabad Gas, Sundarban Gas, etc.

Users can add a new company name dynamically inside the modal.

Gas Bill Date → Date Picker

Actions:

Save → Stores the record in local storage.

Edit → Updates selected record (when coming from Landing Page).

Cancel → Navigates back to Landing Page without saving.

2.2 Landing Page

This page displays all saved records in a tabular format.

Features:

Table Columns:

House Rent Date

Rent Amount

Service Charge & Date

Current Bill (Unit Price, Demand Charge, VAT, Total Bill, Total Reading)

Current Bill Date → From – To

Gas Bill Company Name, Amount, and Date

Action Buttons (per row):

Edit → Opens Create/Edit Page with pre-filled data.

Delete → Removes the record from local storage (with confirmation popup).

Data Handling:

Data is retrieved from local storage on page load.

Table updates in real-time after adding, editing, or deleting a record.

2.3 Delete Functionality (Inside Landing Page)

No separate Delete Page; deletion happens directly in Landing Page.

Flow:

User clicks the Delete button on a row.

A confirmation dialog appears → “Are you sure you want to delete this record?”

On confirmation:

The record is removed from local storage.

The Landing Page table refreshes automatically.

3. Data Storage
Storage Method:

All data will be saved in local storage using AsyncStorage (or equivalent).

Data structure is an array of objects where each object represents one record.


Example Data Structure:
[
  {
    "id": "1",
    "rentDate": "2025-09-01",
    "rentAmount": 15000,
    "serviceCharge": 2000,
    "serviceChargeDate": "2025-09-02",
    "currentBill": {
      "unitPrice": 8,
      "demandCharge": 300,
      "vat": 50,
      "totalBill": 358,   // Auto-calculated
      "pastReading": 500,
      "presentReading": 600,
      "totalReading": 100
    },
    "currentBillDate": {
      "from": "2025-09-01",
      "to": "2025-09-30"
    },
    "gasBillAmount": 1200,
    "gasBillCompany": "Titas Gas",
    "gasBillDate": "2025-09-05"
  }
]

4. User Workflow

Open App → Landing Page

If no data exists → “No records found” message.

If data exists → Show table with all saved records.

Add New Record → Create/Edit Page

User fills in details and clicks Save.

Total Bill is auto-calculated.

Record is stored in local storage.

Redirect back to Landing Page → table refreshes.

Edit Record → Create/Edit Page

User clicks Edit on a row.

Record details are pre-filled in form.

User updates data → Total Bill recalculates automatically.

Changes are stored in local storage.

Redirect back to Landing Page → updated table shows new values.

Delete Record → Landing Page

User clicks Delete on a row.

Confirmation popup appears.

On confirmation → record is deleted from local storage.

Table refreshes automatically.

5. Future Enhancements (Optional)

Export data to Excel/CSV.

Monthly/Yearly expense reports.

Cloud sync (Firebase or Supabase) for backup.

Authentication (User login).