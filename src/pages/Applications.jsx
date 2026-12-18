import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  APPLICATION_STATUSES,
  applicationsToCsv,
  downloadFile,
  getToday,
  mergeImportedApplications,
  validateImportedApplications,
} from "../utils/applicationData";

function Applications({
  applications,
  onDeleteApplication,
  onUpdateStatus,
  onImportApplications,
  onToast,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const fileInputRef = useRef(null);

  const locations = useMemo(
    () =>
      [...new Set(applications.map((item) => item.location).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b)),
    [applications],
  );

  const filteredApplications = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    const filtered = applications.filter((application) => {
      const matchesSearch =
        !search ||
        application.company.toLowerCase().includes(search) ||
        application.role.toLowerCase().includes(search);
      const matchesStatus =
        statusFilter === "All" || application.status === statusFilter;
      const matchesLocation =
        locationFilter === "All" || application.location === locationFilter;
      const matchesDate =
        !dateFilter || application.appliedDate === dateFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesLocation &&
        matchesDate
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "oldest") {
        return a.appliedDate.localeCompare(b.appliedDate);
      }
      if (sortBy === "company") {
        return a.company.localeCompare(b.company);
      }
      return b.appliedDate.localeCompare(a.appliedDate);
    });
  }, [
    applications,
    searchTerm,
    statusFilter,
    locationFilter,
    dateFilter,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setLocationFilter("All");
    setDateFilter("");
    setSortBy("newest");
  };

  const handleDelete = (application) => {
    if (
      window.confirm(
        `Delete ${application.company} - ${application.role}? This cannot be undone.`,
      )
    ) {
      onDeleteApplication(application.id);
    }
  };

  const handleImport = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const content = await file.text();
      const parsed = JSON.parse(content);
      const imported = validateImportedApplications(parsed);
      const result = mergeImportedApplications(applications, imported);

      if (result.applications.length > applications.length) {
        onImportApplications(
          result.applications.slice(applications.length),
        );
      }

      const message =
        result.duplicateCount > 0
          ? `${result.applications.length - applications.length} imported; ${result.duplicateCount} duplicate ID(s) skipped.`
          : `${result.applications.length - applications.length} application(s) imported.`;
      onToast(message, result.duplicateCount ? "warning" : "success");
    } catch (error) {
      onToast(
        error instanceof Error ? error.message : "The JSON file is invalid.",
        "error",
      );
    } finally {
      event.target.value = "";
    }
  };

  const handleExportCsv = () => {
    downloadFile(
      applicationsToCsv(applications),
      `job-applications-${getToday()}.csv`,
      "text/csv;charset=utf-8",
    );
    onToast("CSV exported successfully.");
  };

  const handleExportJson = () => {
    downloadFile(
      JSON.stringify(applications, null, 2),
      `job-applications-${getToday()}.json`,
      "application/json",
    );
    onToast("JSON exported successfully.");
  };

  const hasFilters =
    searchTerm ||
    statusFilter !== "All" ||
    locationFilter !== "All" ||
    dateFilter ||
    sortBy !== "newest";

  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Pipeline</span>
          <h1>All Applications</h1>
          <p>Search, filter, update, and manage every opportunity.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={handleExportCsv}
            disabled={!applications.length}
          >
            Export CSV
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={handleExportJson}
            disabled={!applications.length}
          >
            Export JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="d-none"
            onChange={handleImport}
          />
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => fileInputRef.current?.click()}
          >
            Import JSON
          </button>
          <Link className="btn btn-primary" to="/add-application">
            Add Application
          </Link>
        </div>
      </div>

      <section className="panel filter-panel">
        <div className="row g-3">
          <div className="col-lg-4">
            <label className="form-label" htmlFor="application-search">
              Search company or role
            </label>
            <input
              id="application-search"
              className="form-control"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search applications..."
            />
          </div>
          <div className="col-sm-6 col-lg-2">
            <label className="form-label" htmlFor="status-filter">Status</label>
            <select
              id="status-filter"
              className="form-select"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All statuses</option>
              {APPLICATION_STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          <div className="col-sm-6 col-lg-2">
            <label className="form-label" htmlFor="location-filter">Location</label>
            <select
              id="location-filter"
              className="form-select"
              value={locationFilter}
              onChange={(event) => setLocationFilter(event.target.value)}
            >
              <option value="All">All locations</option>
              {locations.map((location) => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
          <div className="col-sm-6 col-lg-2">
            <label className="form-label" htmlFor="date-filter">Applied Date</label>
            <input
              id="date-filter"
              type="date"
              className="form-control"
              value={dateFilter}
              onChange={(event) => setDateFilter(event.target.value)}
            />
          </div>
          <div className="col-sm-6 col-lg-2">
            <label className="form-label" htmlFor="sort-filter">Sort By</label>
            <select
              id="sort-filter"
              className="form-select"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="newest">Newest date</option>
              <option value="oldest">Oldest date</option>
              <option value="company">Company name</option>
            </select>
          </div>
        </div>
        <div className="filter-footer">
          <span className="text-muted">
            Showing {filteredApplications.length} of {applications.length}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-link"
            onClick={clearFilters}
            disabled={!hasFilters}
          >
            Clear all filters
          </button>
        </div>
      </section>

      <section className="panel table-panel">
        {filteredApplications.length ? (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 applications-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Location</th>
                  <th>Expected Salary</th>
                  <th>Applied Date</th>
                  <th>Application Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((application) => (
                  <tr key={application.id}>
                    <td>
                      <Link
                        className="table-company"
                        to={`/applications/${application.id}`}
                      >
                        {application.company}
                      </Link>
                    </td>
                    <td>{application.role}</td>
                    <td>{application.location || "—"}</td>
                    <td>{application.salary || "—"}</td>
                    <td>{application.appliedDate}</td>
                    <td>
                      <select
                        className={`form-select form-select-sm status-select status-${application.status.toLowerCase()}`}
                        value={application.status}
                        aria-label={`Status for ${application.company}`}
                        onChange={(event) =>
                          onUpdateStatus(application.id, event.target.value)
                        }
                      >
                        {APPLICATION_STATUSES.map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <Link
                          className="btn btn-sm btn-outline-primary"
                          to={`/applications/${application.id}`}
                        >
                          View
                        </Link>
                        <Link
                          className="btn btn-sm btn-outline-secondary"
                          to={`/edit-application/${application.id}`}
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(application)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <h2>{applications.length ? "No matching applications" : "No applications yet"}</h2>
            <p>
              {applications.length
                ? "Try clearing filters or changing your search."
                : "Add your first job application to start tracking."}
            </p>
            {applications.length ? (
              <button type="button" className="btn btn-outline-primary" onClick={clearFilters}>
                Clear Filters
              </button>
            ) : (
              <Link className="btn btn-primary" to="/add-application">
                Add Application
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default Applications;
