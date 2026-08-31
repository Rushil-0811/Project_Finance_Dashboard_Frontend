import React, { useState, useMemo } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Button, Dropdown, Spin } from "antd";
import { CaretDownOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import styles from "../../css/Dashboard.module.css";
import { useAppContext } from "../../context/AppContext";

const COLORS = ["#8676FF", "#FFC65A", "#FF708B", "#82E1FF", "#73E6A1", "#FF9F40"];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value, payload: itemData } = payload[0];
    return (
      <div style={{ background: "#fff", padding: "10px", border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", borderRadius: "6px" }}>
        <p style={{ margin: 0, fontWeight: 600, color: itemData.fill, fontSize: 12 }}>{name}</p>
        <p style={{ margin: "4px 0 0 0", fontSize: 14, fontWeight: 700 }}>
          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)}
        </p>
      </div>
    );
  }
  return null;
};

const filterItems = [
  { key: "this_week", label: "This Week" },
  { key: "this_month", label: "This Month" },
  { key: "this_year", label: "This Year" },
];

const SpendingBreakdownChart = () => {
  const { transactions } = useAppContext();
  const [filter, setFilter] = useState("this_month");

  const chartData = useMemo(() => {
    const now = dayjs();

    const filtered = transactions.filter((tx) => {
      if (tx.type !== "expense") return false;
      const d = dayjs(tx.date);

      if (filter === "this_week") {
        return d.isAfter(now.subtract(7, "day").startOf("day"));
      }
      if (filter === "this_month") {
        return d.month() === now.month() && d.year() === now.year();
      }
      if (filter === "this_year") {
        return d.year() === now.year();
      }
      return false;
    });

    const grouped = filtered.reduce((acc, tx) => {
      const cat = tx.category;
      acc[cat] = (acc[cat] || 0) + Math.abs(tx.amount);
      return acc;
    }, {});

    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value);
  }, [transactions, filter]);

  const getFilterLabel = () => filterItems.find((f) => f.key === filter)?.label || "Select";

  return (
    <div className={styles.chartWrapper}>
      <div className={styles.chartHeader}>
        <div>
          <h3 className={styles.chartTitle}>Spending Breakdown</h3>
        </div>
        <Dropdown
          menu={{ items: filterItems, onClick: ({ key }) => setFilter(key), selectedKeys: [filter] }}
          trigger={["click"]}
        >
          <Button className={styles.filterDropdown}>
            {getFilterLabel()} <CaretDownOutlined />
          </Button>
        </Dropdown>
      </div>
      <div className={styles.chartBody}>
        {!chartData || chartData.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyStateText}>No expense data available.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                labelLine={false}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default SpendingBreakdownChart;