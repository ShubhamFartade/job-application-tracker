import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  APPLICATION_STATUSES,
  getToday,
} from "../utils/applicationData";

const emptyForm = {
  company: "",
  role: "",
  location: "",
  salary: "",
  status: "Applied",
  appliedDate: getToday(),
  followUpDate: "",
  notes: "",
  jobDescription: "",
};

function AddApplication({
  applications,
  onAddApplication,
  onUpdateApplication,
}) {
  const { id } = useParams();
  const editingApplication = id
    ? applications.find((application) => String(application.id) === id)
    : null;
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    let nextForm = emptyForm;
    if (editingApplication) {
      nextForm = {
        company: editingApplication.company || "",
        role: editingApplication.role || "",
        location: editingApplication.location || "",
        salary: editingApplication.salary || "",
        status: editingApplication.status || "Applied",
        appliedDate: editingApplication.appliedDate || getToday(),
        followUpDate: editingApplication.followUpDate || "",
        notes: editingApplication.notes || "",
        jobDescription: editingApplication.jobDescription || "",
      };
    }

    const frame = window.requestAnimationFrame(() => setForm(nextForm));
    return () => window.cancelAnimationFrame(frame);
  }, [editingApplication, id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.company.trim()) nextErrors.company = "Company name is required.";
    if (!form.role.trim()) nextErrors.role = "Job role is required.";
    if (!form.appliedDate) nextErrors.appliedDate = "Applied date is required.";
    if (form.salary && Number(form.salary) < 0) {
      nextErrors.salary = "Expected salary cannot be negative.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const application = {
      id: editingApplication ? editingApplication.id : String(Date.now()),
      company: form.company.trim(),
      role: form.role.trim(),
      location: form.location.trim(),
      salary: form.salary.trim(),
      status: form.status,
      appliedDate: form.appliedDate,
      followUpDate: form.followUpDate,
      notes: form.notes.trim(),
      jobDescription: form.jobDescription.trim(),
      createdAt: editingApplication?.createdAt || new Date().toISOString(),
    };

    if (editingApplication) {
      onUpdateApplication(application);
    } else {
      onAddApplication(application);
    }
  };

  if (id && !editingApplication) {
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

  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <span className="eyebrow">{editingApplication ? "Update" : "Create"}</span>
          <h1>{editingApplication ? "Edit Application" : "Add Application"}</h1>
          <p>
            {editingApplication
              ? "Update application details and follow-up information."
              : "Add a new opportunity to your application pipeline."}
          </p>
        </div>
        <Link className="btn btn-outline-secondary" to="/applications">
          Back to Applications
        </Link>
      </div>

      <form className="panel form-panel" onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="company">
              Company Name <span className="required">*</span>
            </label>
            <input
              id="company"
              name="company"
              className={`form-control ${errors.company ? "is-invalid" : ""}`}
              value={form.company}
              onChange={handleChange}
              placeholder="e.g. TCS"
            />
            {errors.company && <div className="invalid-feedback">{errors.company}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="role">
              Job Role <span className="required">*</span>
            </label>
            <input
              id="role"
              name="role"
              className={`form-control ${errors.role ? "is-invalid" : ""}`}
              value={form.role}
              onChange={handleChange}
              placeholder="e.g. Java Developer"
            />
            {errors.role && <div className="invalid-feedback">{errors.role}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              className="form-control"
              value={form.location}
              onChange={handleChange}
              placeholder="City or Remote"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="salary">Expected Salary</label>
            <input
              id="salary"
              name="salary"
              type="number"
              min="0"
              className={`form-control ${errors.salary ? "is-invalid" : ""}`}
              value={form.salary}
              onChange={handleChange}
              placeholder="Annual expected salary"
            />
            {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label" htmlFor="appliedDate">
              Applied Date <span className="required">*</span>
            </label>
            <input
              id="appliedDate"
              name="appliedDate"
              type="date"
              className={`form-control ${errors.appliedDate ? "is-invalid" : ""}`}
              value={form.appliedDate}
              onChange={handleChange}
            />
            {errors.appliedDate && (
              <div className="invalid-feedback">{errors.appliedDate}</div>
            )}
          </div>
          <div className="col-md-4">
            <label className="form-label" htmlFor="followUpDate">Follow-up Date</label>
            <input
              id="followUpDate"
              name="followUpDate"
              type="date"
              className="form-control"
              value={form.followUpDate}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label" htmlFor="status">Application Status</label>
            <select
              id="status"
              name="status"
              className="form-select"
              value={form.status}
              onChange={handleChange}
            >
              {APPLICATION_STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          <div className="col-12">
            <label className="form-label" htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              className="form-control"
              rows="3"
              value={form.notes}
              onChange={handleChange}
              placeholder="Interview contacts, requirements, or reminders"
            />
          </div>
          <div className="col-12">
            <label className="form-label" htmlFor="jobDescription">
              Job Description <span className="text-muted">(Optional)</span>
            </label>
            <textarea
              id="jobDescription"
              name="jobDescription"
              className="form-control"
              rows="5"
              value={form.jobDescription}
              onChange={handleChange}
              placeholder="Paste the job description"
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingApplication ? "Update Application" : "Save Application"}
          </button>
          <Link className="btn btn-outline-secondary" to="/applications">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export default AddApplication;
