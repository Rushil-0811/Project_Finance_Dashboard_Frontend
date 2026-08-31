import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./css/global.css";

import { AppProvider } from "./context/AppContext";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./components/Dashboard/Dashboard";
import TransactionsPage from "./components/Transactions/TransactionsPage";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="transactions" element={<TransactionsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  </React.StrictMode>,
);
