import React from "react";
import { Row, Col } from "antd";
import styles from "../../css/Insights.module.css";
import { mockInsights } from "../../data/mockData";

const MonthlyComparison = ({ data }) => {
  const maxVal = Math.max(...data.flatMap((d) => [d.income, d.expenses]));

  return (
    <div className={styles.comparisonWrapper}>
      <h3 className={styles.comparisonTitle}>Monthly Income vs Expenses</h3>
      {data.map((row) => (
        <div key={row.month}>
          <div className={styles.comparisonRow}>
            <span className={styles.comparisonMonth}>{row.month}</span>
            <div style={{ flex: 1 }}>
              <div className={styles.barTrack} style={{ marginBottom: 4 }}>
                <div
                  className={`${styles.barFill} ${styles.barIncome}`}
                  style={{ width: `${(row.income / maxVal) * 100}%` }}
                />
              </div>
              <div className={styles.barTrack}>
                <div
                  className={`${styles.barFill} ${styles.barExpense}`}
                  style={{ width: `${(row.expenses / maxVal) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
      <div className={styles.barLegend}>
        <div className={styles.legendItem}>
          <div className={styles.legendDot} style={{ background: "#10b981" }} />
          Income
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendDot} style={{ background: "#ef4444" }} />
          Expenses
        </div>
      </div>
    </div>
  );
};

const InsightsPanel = () => {
  const {
    highestSpendingCategory,
    highestSpendingAmount,
    monthlyComparison,
    savingsRate,
    topObservation,
  } = mockInsights;

  return (
    <Row gutter={[24, 24]} className={styles.insightsGrid}>
      <Col xs={24} sm={12} lg={6}>
        <div className={styles.insightCard}>
          <p className={styles.insightTitle}>Top Spending Category</p>
          <h3 className={styles.insightValue}>{highestSpendingCategory}</h3>
          <p className={styles.insightSub}>
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            }).format(highestSpendingAmount)}{" "}
            this year
          </p>
        </div>
      </Col>

      <Col xs={24} sm={12} lg={6}>
        <div className={styles.insightCard}>
          <p className={styles.insightTitle}>Savings Rate</p>
          <h3 className={styles.insightValue}>{savingsRate}%</h3>
          <p className={styles.insightSub}>of monthly income saved</p>
        </div>
      </Col>

      <Col xs={24} lg={12}>
        <div className={styles.observationCard}>
          <p className={styles.observationLabel}>💡 Key Observation</p>
          <p className={styles.observationText}>{topObservation}</p>
        </div>
      </Col>

      <Col xs={24}>
        <MonthlyComparison data={monthlyComparison} />
      </Col>
    </Row>
  );
};

export default InsightsPanel;
