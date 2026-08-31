import React, { useState, useMemo } from "react";
import {
  Table, Input, Select, Button, Modal, Form,
  DatePicker, InputNumber, message,
} from "antd";
import {
  SearchOutlined, PlusOutlined, EditOutlined,
  DeleteOutlined, LockOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import styles from "../../css/Transactions.module.css";
import { useAppContext } from "../../context/AppContext";

const { Option } = Select;

const CATEGORIES = [
  "Food & Dining", "Transport", "Shopping", "Utilities",
  "Health", "Entertainment", "Income", "Other",
];

const TransactionsPage = () => {
  const { transactions, role, addTransaction, editTransaction, deleteTransaction } = useAppContext();
  const isAdmin = role === "Admin";

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("date_desc");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [form] = Form.useForm();

  const filtered = useMemo(() => {
    let data = [...transactions];

    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (tx) => tx.description.toLowerCase().includes(q) || tx.category.toLowerCase().includes(q)
      );
    }

    if (filterType !== "all") data = data.filter((tx) => tx.type === filterType);
    if (filterCategory !== "all") data = data.filter((tx) => tx.category === filterCategory);

    data.sort((a, b) => {
      switch (sortOrder) {
        case "date_desc": return dayjs(b.date).valueOf() - dayjs(a.date).valueOf();
        case "date_asc": return dayjs(a.date).valueOf() - dayjs(b.date).valueOf();
        case "amount_desc": return Math.abs(b.amount) - Math.abs(a.amount);
        case "amount_asc": return Math.abs(a.amount) - Math.abs(b.amount);
        default: return 0;
      }
    });

    return data;
  }, [transactions, search, filterType, filterCategory, sortOrder]);

  const openAddModal = () => {
    setEditingTx(null);
    form.resetFields();
    form.setFieldsValue({ date: dayjs(), type: "expense" });
    setModalOpen(true);
  };

  const openEditModal = (tx) => {
    setEditingTx(tx);
    form.setFieldsValue({
      description: tx.description,
      category: tx.category,
      type: tx.type,
      amount: Math.abs(tx.amount),
      date: dayjs(tx.date),
    });
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingTx(null);
    form.resetFields();
  };

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const amt = values.type === "expense" ? -Math.abs(values.amount) : Math.abs(values.amount);
      const payload = {
        description: values.description,
        category: values.category,
        type: values.type,
        amount: amt,
        date: values.date.format("YYYY-MM-DD"),
      };

      if (editingTx) {
        editTransaction(editingTx.id, payload);
        message.success("Transaction updated");
      } else {
        addTransaction(payload);
        message.success("Transaction added");
      }

      handleModalClose();
    });
  };

  const handleConfirmDelete = (id) => {
    deleteTransaction(id);
    setDeletingId(null);
    message.success("Transaction deleted");
  };

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (d) => dayjs(d).format("DD MMM YYYY"),
      width: 120,
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      ellipsis: true,
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (cat) => <span className={styles.categoryTag}>{cat}</span>,
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      width: 100,
      render: (type) => (
        <span className={`${styles.typeBadge} ${type === "income" ? styles.typeBadgeIncome : styles.typeBadgeExpense}`}>
          {type}
        </span>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: 130,
      render: (amt) => (
        <span className={amt >= 0 ? styles.amountIncome : styles.amountExpense}>
          {amt >= 0 ? "+" : ""}
          {new Intl.NumberFormat("en-US", {
            style: "currency", currency: "USD", maximumFractionDigits: 0,
          }).format(amt)}
        </span>
      ),
    },
    ...(isAdmin ? [{
      title: "Actions",
      key: "actions",
      width: 160,
      render: (_, record) => (
        deletingId === record.id ? (
          <div className={styles.actionButtons}>
            <Button
              size="small"
              danger
              onClick={() => handleConfirmDelete(record.id)}
              style={{ fontSize: 11, borderRadius: 4 }}
            >
              Confirm
            </Button>
            <Button
              size="small"
              onClick={() => setDeletingId(null)}
              style={{ fontSize: 11, borderRadius: 4 }}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <div className={styles.actionButtons}>
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => openEditModal(record)}
              style={{ border: "none", color: "#1a418d" }}
            />
            <Button
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => setDeletingId(record.id)}
              style={{ border: "none", color: "#ef4444" }}
              danger
            />
          </div>
        )
      ),
    }] : []),
  ];

  return (
    <div className={styles.pageContainer}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>
            Transactions
            {!isAdmin && (
              <span className={styles.viewerPageBadge}>
                <LockOutlined style={{ fontSize: 11 }} />
                View Only
              </span>
            )}
          </h2>
          <p className={styles.pageSubtitle}>{filtered.length} records found</p>
        </div>
        {isAdmin && (
          <Button icon={<PlusOutlined />} className={styles.addButton} onClick={openAddModal}>
            Add Transaction
          </Button>
        )}
      </div>

      <div className={styles.actionBar}>
        <div className={styles.leftFilters}>
          <Input
            className={styles.searchBar}
            placeholder="Search transactions..."
            prefix={<SearchOutlined style={{ color: "#aaa" }} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
          />
          <Select className={styles.filterSelect} value={filterType} onChange={setFilterType}>
            <Option value="all">All Types</Option>
            <Option value="income">Income</Option>
            <Option value="expense">Expense</Option>
          </Select>
          <Select className={styles.filterSelect} value={filterCategory} onChange={setFilterCategory}>
            <Option value="all">All Categories</Option>
            {CATEGORIES.map((c) => <Option key={c} value={c}>{c}</Option>)}
          </Select>
        </div>

        <Select value={sortOrder} onChange={setSortOrder} style={{ width: 160 }}>
          <Option value="date_desc">Date: Newest</Option>
          <Option value="date_asc">Date: Oldest</Option>
          <Option value="amount_desc">Amount: High–Low</Option>
          <Option value="amount_asc">Amount: Low–High</Option>
        </Select>
      </div>

      <div className={styles.tableWrapper}>
        <Table
          dataSource={filtered}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: false }}
          locale={{ emptyText: <div className={styles.emptyState}>No transactions found.</div> }}
          scroll={{ x: 600 }}
        />
      </div>

      <Modal
        title={editingTx ? "Edit Transaction" : "Add Transaction"}
        open={modalOpen}
        onCancel={handleModalClose}
        onOk={handleSubmit}
        okText={editingTx ? "Save Changes" : "Add"}
        okButtonProps={{ style: { background: "#1a418d", borderColor: "#1a418d" } }}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Description" name="description" rules={[{ required: true, message: "Required" }]}>
            <Input placeholder="e.g. Salary, Swiggy Order" />
          </Form.Item>
          <Form.Item label="Date" name="date" rules={[{ required: true, message: "Required" }]}>
            <DatePicker style={{ width: "100%" }} />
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

export default TransactionsPage;