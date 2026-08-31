import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { Button, Dropdown } from "antd";
import { CaretDownOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import styles from "../../css/Dashboard.module.css";
import { useAppContext } from "../../context/AppContext";

const BASE_BALANCE = 18000;

const formatYAxis = (tick) => {
  if (tick >= 1000) return `$${(tick / 1000).toFixed(0)}k`;
  return `$${tick}`;
};

const filterItems = [
  { key: "this_week", label: "This Week" },
  { key: "this_month", label: "This Month" },
  { key: "this_year", label: "This Year" },
];

const BalanceTrendChart = () => {
  const { transactions } = useAppContext();
  const [filter, setFilter] = useState("this_year");

  const chartData = useMemo(() => {
    const now = dayjs();

    if (filter === "this_week") {
      return Array.from({ length: 7 }, (_, i) => {
        const day = now.subtract(6 - i, "day");
        const net = transactions
          .filter((tx) => dayjs(tx.date).isBefore(day.endOf("day")))
          .reduce((sum, tx) => sum + tx.amount, 0);
        return { name: day.format("ddd"), value: Math.round(BASE_BALANCE + net) };
      });
    }

    if (filter === "this_month") {
      return Array.from({ length: 4 }, (_, i) => {
        const weekEnd = now.startOf("month").add((i + 1) * 7 - 1, "day");
        const net = transactions
          .filter((tx) => dayjs(tx.date).isBefore(weekEnd.endOf("day")))
          .reduce((sum, tx) => sum + tx.amount, 0);
        return { name: `Week ${i + 1}`, value: Math.round(BASE_BALANCE + net) };
      });
    }

    if (filter === "this_year") {
      return Array.from({ length: 12 }, (_, i) => {
        const net = transactions
          .filter((tx) => {
            const d = dayjs(tx.date);
            return d.year() === now.year() && d.month() <= i;
          })
          .reduce((sum, tx) => sum + tx.amount, 0);
        return { name: now.month(i).format("MMM"), value: Math.round(BASE_BALANCE + net) };
      });
    }

    return [];
  }, [transactions, filter]);

  const getFilterLabel = () => filterItems.find((f) => f.key === filter)?.label || "Select";

  return (
    <div className={styles.chartWrapper}>
      <div className={styles.chartHeader}>
        <div>
          <h3 className={styles.chartTitle}>Balance Trend</h3>
          <p className={styles.chartSubtitle}>Your account balance over time</p>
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
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              dy={10}
              tick={{ fontSize: 12, fill: "#888" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={formatYAxis}
              tick={{ fontSize: 12, fill: "#888" }}
              domain={["auto", "auto"]}
            />
            <Tooltip
              formatter={(value) => [
                new Intl.NumberFormat("en-US", {
                  style: "currency", currency: "USD", maximumFractionDigits: 0,
                }).format(value),
                "Balance",
              ]}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#1a418d"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BalanceTrendChart;