
import { useCallback, useEffect, useRef, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Toast from "./components/Toast";
import Dashboard from "./pages/Dashboard";
import AddApplication from "./pages/AddApplication";
import Applications from "./pages/Applications";
import ApplicationDetails from "./pages/ApplicationDetails";
import {
  loadApplications,
  saveApplications,
  THEME_KEY,
} from "./utils/applicationData";

function App() {
  const navigate = useNavigate();
  const [initialLoad] = useState(loadApplications);
  const [applications, setApplications] = useState(
    initialLoad.applications,
  );
  const initialApplicationsRef = useRef(initialLoad.applications);
  const [theme, setTheme] = useState(
    () => localStorage.getItem(THEME_KEY) || "light",
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (applications === initialApplicationsRef.current) {
      return undefined;
    }

    if (!saveApplications(applications)) {
      const timer = window.setTimeout(
        () =>
          showToast(
            "Could not save applications to browser storage.",
            "error",
          ),
        0,
      );
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [applications, showToast]);

  useEffect(() => {
    if (!initialLoad.error) return undefined;

    const timer = window.setTimeout(
      () => showToast(initialLoad.error, "error"),
      0,
    );
    return () => window.clearTimeout(timer);
  }, [initialLoad.error, showToast]);

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addApplication = (job) => {
    setApplications((current) => [...current, job]);
    navigate("/applications");
    showToast("Application added successfully.");
  };

  const deleteApplication = (id) => {
    setApplications((current) =>
      current.filter((job) => String(job.id) !== String(id)),
    );
    showToast("Application deleted.");
  };

  const updateApplication = (updatedJob) => {
    setApplications((current) =>
      current.map((job) =>
        String(job.id) === String(updatedJob.id) ? updatedJob : job,
      ),
    );
    navigate("/applications");
    showToast("Application updated successfully.");
  };

  const updateApplicationStatus = (id, newStatus) => {
    setApplications((current) =>
      current.map((job) =>
        String(job.id) === String(id)
          ? { ...job, status: newStatus }
          : job,
      ),
    );
    showToast("Application status updated.");
  };

  const importApplications = (imported) => {
    setApplications((current) => [...current, ...imported]);
    showToast(`${imported.length} application(s) imported.`);
  };

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) => (current === "light" ? "dark" : "light"))
        }
        onToggleSidebar={() => setSidebarOpen((current) => !current)}
      />
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Dashboard applications={applications} />} />
          <Route
            path="/applications"
            element={
              <Applications
                applications={applications}
                onDeleteApplication={deleteApplication}
                onUpdateStatus={updateApplicationStatus}
                onImportApplications={importApplications}
                onToast={showToast}
              />
            }
          />
          <Route
            path="/applications/:id"
            element={<ApplicationDetails applications={applications} />}
          />
          <Route
            path="/add-application"
            element={
              <AddApplication
                applications={applications}
                onAddApplication={addApplication}
                onUpdateApplication={updateApplication}
              />
            }
          />
          <Route
            path="/edit-application/:id"
            element={
              <AddApplication
                applications={applications}
                onAddApplication={addApplication}
                onUpdateApplication={updateApplication}
              />
            }
          />
          <Route path="*" element={<Dashboard applications={applications} />} />
        </Routes>
      </main>
      <Toast toast={toast} onClose={() => setToast(null)} />
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}

export default App;
