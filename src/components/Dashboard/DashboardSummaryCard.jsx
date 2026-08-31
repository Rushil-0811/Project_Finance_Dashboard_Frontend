import React from "react";
import styles from "../../css/Dashboard.module.css";

const DashboardSummaryCard = ({ title, subtitle, icon, stats = [] }) => {
  return (
    <div className={styles.summaryCard}>
      <div className={styles.cardHeader}>
        <div className={styles.cardTitleWrapper}>
          <h3 className={styles.cardTitle}>{title}</h3>
          <p className={styles.cardSubtitle}>{subtitle}</p>
        </div>
        <div className={styles.cardIconWrapper}>{icon}</div>
      </div>
      <div className={styles.cardBody}>
        {stats.map((stat, index) => (
          <div className={styles.statBlock} key={index}>
            <h4
              className={`${styles.statValue} ${
                stat.trend === "up"
                  ? styles.trendUp
                  : stat.trend === "down"
                    ? styles.trendDown
                    : ""
              }`}
            >
              {stat.value}
            </h4>
            <p className={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardSummaryCard;
