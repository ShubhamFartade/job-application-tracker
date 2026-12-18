function DashboardCard({ title, value, detail, tone }) {
  return (
    <div className="col-sm-6 col-xl-4">
      <div className={`stat-card stat-${tone}`}>
        <div>
          <div className="stat-label">{title}</div>
          <div className="stat-value">{value}</div>
          {detail && <div className="stat-detail">{detail}</div>}
        </div>
      </div>
    </div>
  );
}

export default DashboardCard;
