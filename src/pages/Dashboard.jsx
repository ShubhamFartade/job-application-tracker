import { Link } from "react-router-dom";
import DashboardCard from "../components/DashboardCard";
import {
  APPLICATION_STATUSES,
  getToday,
} from "../utils/applicationData";

function Dashboard({ applications }) {
  const total = applications.length;
  const counts = applications.reduce(
    (result, application) => {
      result[application.status] = (result[application.status] || 0) + 1;
      return result;
    },
    {},
  );
  const selected = counts.Selected || 0;
  const interviews = counts.Interview || 0;
  const selectionRate = total ? Math.round((selected / total) * 100) : 0;
  const interviewRate = total ? Math.round((interviews / total) * 100) : 0;
  const today = getToday();

  const sortedApplications = [...applications].sort(
    (a, b) =>
      new Date(b.createdAt || b.appliedDate).getTime() -
      new Date(a.createdAt || a.appliedDate).getTime(),
  );
  const recentApplications = sortedApplications.slice(0, 5);
  const followUps = applications
    .filter((application) => application.followUpDate)
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));
  const overdueFollowUps = followUps.filter(
    (application) => application.followUpDate < today,
  );
  const upcomingFollowUps = followUps.filter(
    (application) => application.followUpDate >= today,
  );

  const statusCards = [
    ["Applied", "primary"],
    ["Shortlisted", "warning"],
    ["Interview", "info"],
    ["Selected", "success"],
    ["Rejected", "danger"],
  ];

  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Overview</span>
          <h1>Dashboard</h1>
          <p>Track progress, upcoming actions, and application outcomes.</p>
        </div>
        <Link className="btn btn-primary" to="/add-application">
          Add Application
        </Link>
      </div>

      <div className="row g-3">
        <DashboardCard
          title="Total Applications"
          value={total}
          detail="All tracked applications"
          tone="primary"
        />
        {statusCards.map(([status, tone]) => (
          <DashboardCard
            key={status}
            title={status}
            value={counts[status] || 0}
            detail={`${total ? Math.round(((counts[status] || 0) / total) * 100) : 0}% of total`}
            tone={tone}
          />
        ))}
        <DashboardCard
          title="Selection Rate"
          value={`${selectionRate}%`}
          detail={`${selected} selected`}
          tone="success"
        />
        <DashboardCard
          title="Interview Rate"
          value={`${interviewRate}%`}
          detail={`${interviews} interviews`}
          tone="info"
        />
      </div>

      <div className="row g-4 mt-1">
        <div className="col-xl-7">
          <section className="panel h-100">
            <div className="panel-heading">
              <div>
                <h2>Recent Applications</h2>
                <p>Latest five records</p>
              </div>
              <Link to="/applications" className="btn btn-sm btn-outline-primary">
                View all
              </Link>
            </div>
            {recentApplications.length ? (
              <div className="list-group list-group-flush">
                {recentApplications.map((application) => (
                  <Link
                    key={application.id}
                    to={`/applications/${application.id}`}
                    className="list-group-item list-group-item-action recent-item"
                  >
                    <div>
                      <strong>{application.company}</strong>
                      <div className="text-muted small">{application.role}</div>
                    </div>
                    <div className="text-end">
                      <span className={`status-badge status-${application.status.toLowerCase()}`}>
                        {application.status}
                      </span>
                      <div className="text-muted small mt-1">
                        {application.appliedDate}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty-state compact">
                <h3>No applications yet</h3>
                <p>Add your first job application to see it here.</p>
              </div>
            )}
          </section>
        </div>

        <div className="col-xl-5">
          <section className="panel h-100">
            <div className="panel-heading">
              <div>
                <h2>Status Distribution</h2>
                <p>Applications by current status</p>
              </div>
            </div>
            <div className="distribution-chart">
              {APPLICATION_STATUSES.map((status) => {
                const count = counts[status] || 0;
                const width = total ? (count / total) * 100 : 0;
                return (
                  <div className="distribution-row" key={status}>
                    <div className="distribution-label">
                      <span>{status}</span>
                      <strong>{count}</strong>
                    </div>
                    <div className="distribution-track">
                      <div
                        className={`distribution-bar status-bar-${status.toLowerCase()}`}
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <section className="panel mt-4">
        <div className="panel-heading">
          <div>
            <h2>Follow-up Reminders</h2>
            <p>Overdue actions and upcoming follow-ups</p>
          </div>
        </div>
        {overdueFollowUps.length || upcomingFollowUps.length ? (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Follow-up Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[...overdueFollowUps, ...upcomingFollowUps].slice(0, 8).map(
                  (application) => {
                    const overdue = application.followUpDate < today;
                    return (
                      <tr key={application.id} className={overdue ? "overdue-row" : ""}>
                        <td>
                          <Link to={`/applications/${application.id}`}>
                            {application.company}
                          </Link>
                        </td>
                        <td>{application.role}</td>
                        <td>
                          {application.followUpDate}
                          {overdue && (
                            <span className="badge text-bg-danger ms-2">Overdue</span>
                          )}
                        </td>
                        <td>{application.status}</td>
                      </tr>
                    );
                  },
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state compact">
            <h3>No follow-ups scheduled</h3>
            <p>Add a follow-up date while creating or editing an application.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
