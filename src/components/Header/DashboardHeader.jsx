import React, { useState } from "react";
import { NavLink } from "react-router";
import { DatePicker, Dropdown, Button, Space, Tooltip } from "antd";
import {
  CaretDownOutlined,
  CalendarOutlined,
  EyeOutlined,
  EditOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import styles from "../../css/DashboardHeader.module.css";
import { useAppContext } from "../../context/AppContext";

const { RangePicker } = DatePicker;

const ROLES = ["Admin", "Viewer"];

const DashboardHeader = () => {
  const { dateFilter, setDateFilter, role, setRole } = useAppContext();
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const isViewer = role === "Viewer";

  const getButtonText = () => {
    if (!dateFilter || !dateFilter[0] || !dateFilter[1]) return "Select Date";
    const start = dateFilter[0];
    const end = dateFilter[1];
    const isToday = start.isSame(dayjs(), "day") && end.isSame(dayjs(), "day");
    return isToday
      ? `Today: ${start.format("DD MMM YYYY")}`
      : `${start.format("DD MMM YYYY")} – ${end.format("DD MMM YYYY")}`;
  };

  const roleMenuItems = ROLES.map((r) => ({ key: r, label: r }));

  return (
    <header className={styles.dashboardHeader}>
      <div className={styles.topRow}>
        <div className={styles.leftGroup}>
          <span className={styles.logo}>
            fin<span className={styles.logoAccent}>.</span>dashboard
          </span>
          <nav className={styles.navLinks}>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.navLinkActive}`
                  : styles.navLink
              }
            >
              Overview
            </NavLink>
            <NavLink
              to="/transactions"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.navLinkActive}`
                  : styles.navLink
              }
            >
              Transactions
            </NavLink>
          </nav>
        </div>

        <div className={styles.rightGroup}>
          <Space wrap>
            <div
              className={styles.glassWrapper}
              style={{ position: "relative" }}
            >
              <Button
                className={styles.transparentButton}
                style={{ border: "none" }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDatePickerOpen(!datePickerOpen);
                }}
              >
                <CalendarOutlined style={{ color: "white" }} />
                {getButtonText()}
                <CaretDownOutlined style={{ color: "white" }} />
              </Button>
              <RangePicker
                open={datePickerOpen}
                onOpenChange={setDatePickerOpen}
                value={dateFilter}
                onChange={(dates) => {
                  if (dates) setDateFilter(dates);
                }}
                allowClear={false}
                arrow={false}
                renderExtraFooter={() => (
                  <Button
                    type="primary"
                    style={{ width: "100%" }}
                    onClick={() => {
                      setDateFilter([dayjs(), dayjs()]);
                      setDatePickerOpen(false);
                    }}
                  >
                    Today
                  </Button>
                )}
                style={{
                  position: "absolute",
                  opacity: 0,
                  pointerEvents: "none",
                  top: 0,
                  left: 0,
                  height: "100%",
                  width: "100%",
                }}
              />
            </div>

            <Tooltip
              title={
                isViewer
                  ? "Switch to Admin to edit data"
                  : "You have full access"
              }
            >
              <Dropdown
                menu={{
                  items: roleMenuItems,
                  onClick: ({ key }) => setRole(key),
                  selectedKeys: [role],
                }}
                trigger={["click"]}
              >
                <div className={styles.roleBadge}>
                  {isViewer ? (
                    <EyeOutlined style={{ fontSize: 12 }} />
                  ) : (
                    <EditOutlined style={{ fontSize: 12 }} />
                  )}
                  {role}
                  <CaretDownOutlined style={{ fontSize: 11 }} />
                </div>
              </Dropdown>
            </Tooltip>
          </Space>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.greetingSection}>
          <h1 className={styles.greeting}>
            Hello, {isViewer ? "User" : "Admin"}!
          </h1>
          <p className={styles.subGreeting}>
            Track and understand your financial activity
          </p>
        </div>

        {isViewer && (
          <div className={styles.viewerBanner}>
            <EyeOutlined style={{ fontSize: 13 }} />
            You are in Viewer mode — editing is disabled
          </div>
        )}
      </div>
    </header>
  );
};

export default DashboardHeader;
