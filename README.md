# Food Order App

## 專案簡介

- 使用 React 與 Node.js 開發一個線上點餐系統。
- 使用者可以瀏覽餐點、將餐點加入購物車然後送出訂單，由後端 API 儲存訂單資料。
- 後端提供餐點清單與建立訂單的 API，並驗證訂單資料。
- 前端使用 React、useState、useContext、useReducer 等 Build-in Hooks 和 Custom Hook 跟 Modal，開發單頁點餐網頁。

## 技術堆疊（Tech Stack）

- Frontend：
  - React, React Hooks (`useState`, `useEffect`, `useContext`, `useReducer`, `useActionState`)
  - Context API（購物車狀態、頁面流程）
  - Custom Hook（`useHttp`）處理 API 發送請求、Loading 狀態和 Error
  - Vite、CSS、HTML5
- Backend：
  - Node.js
  - Express
- Database：
  - JSON 檔案模擬資料庫（`available-meals.json`, `orders.json`）
- Tools：
  - npm / Node.js Scripts
  - Git

## 功能特色（Features）

- 餐點展示
  - 前端自動向後端 API 取得餐點資料，並顯示圖片、名稱、價格和描述。
- 購物車管理
  - 提供加入、刪除、調整餐點跟總金額計算功能。
- 結帳
- 表單送出與驗證
  - 前端送出表單資料，後端驗證表單欄位和購物車內容，錯誤時回傳 400 與錯誤訊息。
- 自訂 HTTP Hook
  - 用 `useHttp` 去封裝 `fetch` 和處理回傳資訊，並自動發送 GET 請求。
- Modal 介面
  - 建立彈出視窗，用於購物車和結帳畫面。
- 訂單儲存
  - 後端產生訂單 ID，並將新訂單寫入 `orders.json`，模擬資料庫存儲。

## 截圖

  <img width="2732" height="1477" alt="Image" src="https://github.com/user-attachments/assets/405f30f6-0735-4299-b488-634eef57583a" />

  <img width="2701" height="1457" alt="Image" src="https://github.com/user-attachments/assets/87b998af-e816-45d0-b8d0-ea5b7216bf6c" />

  <img width="2707" height="1469" alt="Image" src="https://github.com/user-attachments/assets/cb1324c8-315d-4531-a843-dcb4821efea3" />

  <img width="2719" height="1458" alt="Image" src="https://github.com/user-attachments/assets/4aa78e9c-f9de-4f19-8ff0-0e97de062358" />

## 安裝與執行（Installation）

### 1. Clone 專案

```bash
git clone https://github.com/dittooooo/Food-Order-Project.git
```

### 2. 啟動 Backend

```bash
npm install
npm start
```

### 3. 啟動 Frontend

```bash
npm install
npm run dev
```

## 專案架構

```bash
frontend/
  └──src/
     ├── assets/
     ├── components/
     │   ├── UI/
     │   │   ├── Button.jsx
     │   │   ├── Input.jsx
     │   │   └── Modal.jsx
     │   ├── Cart.jsx
     │   ├── CartItem.jsx
     │   ├── Checkout.jsx
     │   ├── Header.jsx
     │   ├── MealItem.jsx
     │   └── Meals.jsx
     ├── hook/
     │   └── useHttp.js
     ├── store/
     │   ├── CartContext.jsx
     │   └── UserProgressContext.jsx
     ├── util/
     │   └── formatting.js
     ├── App.jsx
     ├── main.jsx
     └── index.css

backend/
 ├── app.js
 ├── data/
 │   ├── available-meals.json
 │   └── orders.json
 ├── public/
 ├── package.json
 └── package-lock.json
```

## 作者（Contact）

GitHub: https://github.com/dittooooo
Email: j5267812@gmail.com
