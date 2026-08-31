import React, { useState, useMemo } from "react";
import { Row, Col, Button, Modal, Form, Select, InputNumber, message } from "antd";
import { PlusOutlined, LockOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import styles from "../../css/Dashboard.module.css";
import { useAppContext } from "../../context/AppContext";

import DashboardSummaryCard from "./DashboardSummaryCard";
import BalanceTrendChart from "./BalanceTrendChart";
import SpendingBreakdownChart from "./SpendingBreakdownChart";
import InsightsPanel from "../Insights/InsightsPanel";

const { Option } = Select;

const CATEGORIES = [
  "Food & Dining", "Transport", "Shopping", "Utilities",
  "Health", "Entertainment", "Income", "Other",
];

const BASE_BALANCE = 18000;

const fmt = (val) =>
  new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 0,
  }).format(val);

const Dashboard = () => {
  const { role, transactions, addTransaction } = useAppContext();
  const isAdmin = role === "Admin";

  const [quickModalOpen, setQuickModalOpen] = useState(false);
  const [form] = Form.useForm();

  const currentMonth = dayjs().month();
  const currentYear = dayjs().year();
  const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const summary = useMemo(() => {
    const thisMonthTx = transactions.filter((tx) => {
      const d = dayjs(tx.date);
      return d.month() === currentMonth && d.year() === currentYear;
    });

    const lastMonthTx = transactions.filter((tx) => {
      const d = dayjs(tx.date);
      return d.month() === lastMonth && d.year() === lastMonthYear;
    });

    const totalIncome = thisMonthTx
      .filter((tx) => tx.type === "income")
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

    const totalExpenses = thisMonthTx
      .filter((tx) => tx.type === "expense")
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

    const lastMonthExpenses = lastMonthTx
      .filter((tx) => tx.type === "expense")
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

    const lastMonthIncome = lastMonthTx
      .filter((tx) => tx.type === "income")
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

    // Total balance = base starting balance + net of all transactions
    const netAllTime = transactions.reduce((sum, tx) => sum + tx.amount, 0);
    const totalBalance = BASE_BALANCE + netAllTime;

    const savings = totalIncome - totalExpenses;
    const savingsRate = totalIncome > 0
      ? ((savings / totalIncome) * 100).toFixed(1)
      : "0.0";

    // Only show expense comparison if last month had meaningful expenses (>0)
    const hasLastMonthData = lastMonthExpenses > 0;
    const expenseChange = hasLastMonthData
      ? (((totalExpenses - lastMonthExpenses) / lastMonthExpenses) * 100).toFixed(1)
      : null;

    // For expenses: going DOWN is good (green), going UP is bad (red)
    const expenseTrend = expenseChange !== null
      ? (parseFloat(expenseChange) <= 0 ? "down" : "up")
      : null;

    const expenseChangeLabel = expenseChange !== null
      ? `${parseFloat(expenseChange) > 0 ? "+" : ""}${expenseChange}% vs last month`
      : "—";

    // Income comparison
    const incomeChange = lastMonthIncome > 0
      ? (((totalIncome - lastMonthIncome) / lastMonthIncome) * 100).toFixed(1)
      : null;

    const incomeTrend = incomeChange !== null
      ? (parseFloat(incomeChange) >= 0 ? "up" : "down")
      : null;

    const incomeChangeLabel = incomeChange !== null
      ? `${parseFloat(incomeChange) > 0 ? "+" : ""}${incomeChange}% vs last month`
      : "—";

    const incomeSources = new Set(
      thisMonthTx.filter((tx) => tx.type === "income").map((tx) => tx.category)
    ).size;

    return {
      totalBalance,
      totalIncome,
      totalExpenses,
      savings,
      savingsRate,
      expenseChangeLabel,
      expenseTrend,
      incomeChangeLabel,
      incomeTrend,
      incomeSources,
    };
  }, [transactions, currentMonth, currentYear, lastMonth, lastMonthYear]);

  const balanceStats = [
    { label: "Total Balance", value: fmt(summary.totalBalance) },
    { label: "Net This Month", value: fmt(summary.totalIncome - summary.totalExpenses), trend: summary.totalIncome >= summary.totalExpenses ? "up" : "down" },
  ];

  const incomeStats = [
    { label: "This Month", value: fmt(summary.totalIncome) },
    { label: "vs Last Month", value: summary.incomeChangeLabel, trend: summary.incomeTrend },
  ];

  const expenseStats = [
    { label: "This Month", value: fmt(summary.totalExpenses) },
    { label: "vs Last Month", value: summary.expenseChangeLabel, trend: summary.expenseTrend },
  ];

  const savingsStats = [
    { label: "Saved", value: fmt(Math.max(0, summary.savings)) },
    { label: "Savings Rate", value: `${summary.savingsRate}%`, trend: parseFloat(summary.savingsRate) >= 20 ? "up" : "down" },
  ];

  const handleQuickAdd = () => {
    form.validateFields().then((values) => {
      const amt = values.type === "expense"
        ? -Math.abs(values.amount)
        : Math.abs(values.amount);
      addTransaction({
        description: values.description || "Manual Entry",
        category: values.category,
        type: values.type,
        amount: amt,
        date: new Date().toISOString().split("T")[0],
      });
      message.success("Transaction added");
      setQuickModalOpen(false);
      form.resetFields();
    });
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.overviewActionBar}>
        <h2 className={styles.overviewTitle}>Overview</h2>
        {isAdmin ? (
          <Button
            icon={<PlusOutlined />}
            className={styles.quickAddButton}
            onClick={() => setQuickModalOpen(true)}
          >
            Quick Add Transaction
          </Button>
        ) : (
          <div className={styles.readOnlyBadge}>
            <LockOutlined style={{ fontSize: 12 }} />
            Read Only
          </div>
        )}
      </div>

      <Row gutter={[24, 24]} className={styles.cardGrid}>
        <Col xs={24} sm={12} lg={6}>
          <DashboardSummaryCard
            title="Total Balance"
            subtitle="Starting balance + all transactions"
            icon="💰"
            stats={balanceStats}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <DashboardSummaryCard
            title="Monthly Income"
            subtitle="Income this month"
            icon="📈"
            stats={incomeStats}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <DashboardSummaryCard
            title="Monthly Expenses"
            subtitle="Spent this month"
            icon="📉"
            stats={expenseStats}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <DashboardSummaryCard
            title="Savings"
            subtitle="Net savings this month"
            icon="🏦"
            stats={savingsStats}
          />
        </Col>
      </Row>

      <Row gutter={[24, 24]} className={styles.chartGrid}>
        <Col xs={24} lg={16}>
          <div className={styles.chartContainer}>
            <BalanceTrendChart />
          </div>
        </Col>
        <Col xs={24} lg={8}>
          <div className={styles.chartContainer}>
            <SpendingBreakdownChart />
          </div>
        </Col>
      </Row>

      <InsightsPanel />

      <Modal
        title="Quick Add Transaction"
        open={quickModalOpen}
        onCancel={() => { setQuickModalOpen(false); form.resetFields(); }}
        onOk={handleQuickAdd}
        okText="Add"
        okButtonProps={{ style: { background: "#1a418d", borderColor: "#1a418d" } }}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }} initialValues={{ type: "expense" }}>
          <Form.Item label="Description" name="description">
            <input
              placeholder="e.g. Grocery run"
              style={{ width: "100%", padding: "6px 10px", border: "1px solid #d9d9d9", borderRadius: 6, fontSize: 14 }}
            />
          </Form.Item>
          <Form.Item label="Type" name="type" rules={[{ required: true }]}>
            <Select>
              <Option value="income">Income</Option>
              <Option value="expense">Expense</Option>
            </Select>
          </Form.Item>
          <Form.Item label="Category" name="category" rules={[{ required: true, message: "Required" }]}>
            <Select placeholder="Select category">
              {CATEGORIES.map((c) => <Option key={c} value={c}>{c}</Option>)}
            </Select>
          </Form.Item>
          <Form.Item label="Amount (USD)" name="amount" rules={[{ required: true, message: "Required" }]}>
            <InputNumber min={0} style={{ width: "100%" }} placeholder="e.g. 500" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Dashboard;