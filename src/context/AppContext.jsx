import React, { createContext, useContext, useState } from "react";
import dayjs from "dayjs";
import { mockTransactions } from "../data/mockData";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [dateFilter, setDateFilter] = useState([dayjs(), dayjs()]);
  const [role, setRole] = useState("Admin");
  const [transactions, setTransactions] = useState(mockTransactions);

  const addTransaction = (tx) => {
    setTransactions((prev) => [{ ...tx, id: Date.now() }, ...prev]);
  };

  const editTransaction = (id, updated) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updated } : tx)),
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        dateFilter,
        setDateFilter,
        role,
        setRole,
        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
