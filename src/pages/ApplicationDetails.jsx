import { Link, useParams } from "react-router-dom";
import { getToday } from "../utils/applicationData";

function ApplicationDetails({ applications }) {
  const { id } = useParams();
  const application = applications.find(
    (item) => String(item.id) === id,
  );

  if (!application) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <h1>Application not found</h1>
          <p>The application may have been deleted or the link is invalid.</p>
          <Link className="btn btn-primary" to="/applications">
            Back to Applications
          </Link>
        </div>
      </div>
    );
  }

  const overdue =
    application.followUpDate &&
    application.followUpDate < getToday();
  const details = [
    ["Application ID", application.id],
    ["Company", application.company],
    ["Job Role", application.role],
    ["Location", application.location || "Not provided"],
    ["Expected Salary", application.salary || "Not provided"],
    ["Applied Date", application.appliedDate],
    ["Follow-up Date", application.followUpDate || "Not scheduled"],
    ["Created At", application.createdAt],
  ];

  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Application Details</span>
          <h1>{application.company}</h1>
          <p>{application.role}</p>
        </div>
        <div className="d-flex gap-2">
          <Link
            className="btn btn-outline-secondary"
            to="/applications"
          >
            Back to Applications
          </Link>
          <Link
            className="btn btn-primary"
            to={`/edit-application/${application.id}`}
          >
            Edit Application
          </Link>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <section className="panel details-panel">
            <div className="details-header">
              <div>
                <h2>Application Information</h2>
                <p>Full details for this opportunity</p>
              </div>
              <span
                className={`status-badge status-${application.status.toLowerCase()}`}
              >
                {application.status}
              </span>
            </div>
            <dl className="details-grid">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {overdue && (
              <div className="alert alert-danger mb-0">
                This follow-up date is overdue.
              </div>
            )}
          </section>
        </div>
        <div className="col-lg-4">
          <section className="panel h-100">
            <h2>Notes</h2>
            <p className="detail-copy">
              {application.notes || "No notes have been added."}
            </p>
          </section>
        </div>
        <div className="col-12">
          <section className="panel">
            <h2>Job Description</h2>
            <p className="detail-copy job-description">
              {application.jobDescription ||
                "No job description has been added."}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default ApplicationDetails;
