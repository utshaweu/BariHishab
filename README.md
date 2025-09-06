# 📱 BariHishab – House Expense Manager

BariHishab is a **React Native** mobile application for tracking and managing house-related expenses such as rent, service charges, electricity bills, and gas bills.  
It provides simple **CRUD (Create, Read, Update, Delete)** functionality with **local storage persistence** using `AsyncStorage`.

---

## 🚀 Features

- Add, edit, and delete expense records.
- Auto-calculated fields for **Total Bill** and **Total Reading**.
- Data persistence via **AsyncStorage**.
- Dynamic dropdown for Gas Bill companies.
- Clean tabular display of records on Landing Page.
- Confirmation dialog before deleting records.

---

## 📂 App Pages

### 1. Create/Edit Page
Used to **add new records** or **update existing records**.

#### Fields & Inputs:
- **House Rent Date** → Date Picker  
- **Rent Amount** → Numeric Input  
- **Service Charge** → Numeric Input  
- **Service Charge Date** → Date Picker  

#### Current Bill (Composite Field):
- Unit Price → Numeric Input  
- Demand Charge → Numeric Input  
- VAT → Numeric Input  
- **Total Bill (auto-calculated)** → `Unit Price + Demand Charge + VAT` (read-only)  

#### Current Bill Date (Range):
- From Date → Date Picker  
- To Date → Date Picker  

#### Current Unit (Auto-calculated):
- Past Reading → Numeric Input  
- Present Reading → Numeric Input  
- **Total Reading = Present – Past** (read-only)  

#### Gas Bill:
- Gas Bill Amount → Numeric Input  
- Gas Bill Company → Dropdown (modal)  
  - Default: Titas Gas, Bakhrabad Gas, Jalalabad Gas, Sundarban Gas  
  - Users can **add new company dynamically**  
- Gas Bill Date → Date Picker  

#### Actions:
- **Save** → Stores record in local storage  
- **Edit** → Updates existing record  
- **Cancel** → Navigates back without saving  

---

### 2. Landing Page
Displays all saved records in a **tabular format**.

#### Table Columns:
- House Rent Date  
- Rent Amount  
- Service Charge & Date  
- Current Bill (Unit Price, Demand Charge, VAT, Total Bill, Total Reading)  
- Current Bill Date (From – To)  
- Gas Bill Company, Amount, and Date  

#### Actions per row:
- **Edit** → Opens Create/Edit Page with pre-filled data  
- **Delete** → Removes record from local storage (with confirmation)  

#### Data Handling:
- Records are loaded from local storage on page load  
- Table refreshes in real-time after **add/edit/delete**  

---

### 3. Delete Functionality
- Deletion is done directly inside the **Landing Page**  
- Flow:  
  1. User clicks **Delete**  
  2. Confirmation popup → *“Are you sure you want to delete this record?”*  
  3. On confirmation → Record removed & table auto-refreshes  

---

## 💾 Data Storage

All records are stored locally using **AsyncStorage** as an array of objects.

#### Example Data Structure:
```json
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
      "totalBill": 358,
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

## 🔄 User Workflow

1. **Open App → Landing Page**  
   - If no data → Show *“No records found”*  
   - If data exists → Show table with all saved records  

2. **Add New Record → Create/Edit Page**  
   - Fill in details  
   - Auto-calculations (Total Bill, Total Reading) happen automatically  
   - Click **Save** → Record stored in local storage  
   - Redirected back to Landing Page (table refreshes)  

3. **Edit Record → Create/Edit Page**  
   - Open record from table (pre-filled values)  
   - Update details → Auto-recalculate totals  
   - Click **Save** → Updates stored in local storage  
   - Landing Page updates automatically  

4. **Delete Record → Landing Page**  
   - Click **Delete** on a record  
   - Confirmation popup appears (*“Are you sure you want to delete this record?”*)  
   - On confirm → Record removed from local storage  
   - Table refreshes automatically  

---

## 🔮 Future Enhancements

- 📊 Export data to **Excel/CSV**  
- 📅 Monthly/Yearly **expense reports**  
- ☁️ Cloud sync with **Firebase/Supabase** for backup  
- 🔑 User **authentication & login**  


## 📦 Installation & Setup

```bash
# Clone repository
git clone https://github.com/your-username/barihishab.git

# Navigate into project
cd barihishab

# Install dependencies
npm install

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run with Expo (if using Expo setup)
npm start

