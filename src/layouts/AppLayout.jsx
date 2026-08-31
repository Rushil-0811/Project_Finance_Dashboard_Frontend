import React from "react";
import { Outlet } from "react-router";
import styles from "../css/AppLayout.module.css";
import DashboardHeader from "../components/Header/DashboardHeader";

const AppLayout = () => {
  return (
    <div className={styles.adminLayout}>
      <div className={styles.adminContent}>
        <DashboardHeader />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
