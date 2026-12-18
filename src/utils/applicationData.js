export const APPLICATION_STATUSES = [
  "Applied",
  "Shortlisted",
  "Interview",
  "Selected",
  "Rejected",
];

export const STORAGE_KEY = "applications";
export const THEME_KEY = "job-tracker-theme";
const CORRUPTED_STORAGE_KEY = `${STORAGE_KEY}.corrupted-backup`;

export function getToday() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offset).toISOString().split("T")[0];
}

export function normalizeApplication(application, index = 0) {
  const now = new Date().toISOString();
  const rawId = application?.id;
  const id =
    rawId === undefined || rawId === null || rawId === ""
      ? `${Date.now()}-${index}`
      : String(rawId);

  return {
    id,
    company: String(application?.company ?? "").trim(),
    role: String(application?.role ?? "").trim(),
    location: String(application?.location ?? "").trim(),
    salary: String(application?.salary ?? "").trim(),
    status: APPLICATION_STATUSES.includes(application?.status)
      ? application.status
      : "Applied",
    appliedDate: application?.appliedDate || getToday(),
    followUpDate: application?.followUpDate || "",
    notes: String(application?.notes ?? ""),
    jobDescription: String(application?.jobDescription ?? ""),
    createdAt: application?.createdAt || now,
  };
}

export function loadApplications() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return { applications: [], error: null };
    }

    let parsed;
    try {
      parsed = JSON.parse(saved);
    } catch {
      const recoverySaved = backupCorruptedData(saved);
      return {
        applications: [],
        error: recoverySaved
          ? "Stored application data is invalid. A recovery copy was saved and the tracker opened with no applications."
          : "Stored application data is invalid. The original data was left untouched, but a recovery copy could not be saved.",
      };
    }

    if (!Array.isArray(parsed)) {
      const recoverySaved = backupCorruptedData(saved);
      return {
        applications: [],
        error: recoverySaved
          ? "Stored application data has an invalid format. A recovery copy was saved and the tracker opened with no applications."
          : "Stored application data has an invalid format. The original data was left untouched, but a recovery copy could not be saved.",
      };
    }

    return {
      applications: parsed.map(normalizeApplication),
      error: null,
    };
  } catch {
    return {
      applications: [],
      error: "Browser storage could not be read. The tracker opened with no applications.",
    };
  }
}

function backupCorruptedData(savedData) {
  try {
    if (!localStorage.getItem(CORRUPTED_STORAGE_KEY)) {
      localStorage.setItem(CORRUPTED_STORAGE_KEY, savedData);
    }
    return true;
  } catch {
    return false;
  }
}

export function saveApplications(applications) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    return true;
  } catch {
    return false;
  }
}

export function validateImportedApplications(value) {
  if (!Array.isArray(value)) {
    throw new Error("The JSON file must contain an array of applications.");
  }

  if (value.some((item) => !item || typeof item !== "object")) {
    throw new Error("Every application must be a JSON object.");
  }

  const normalized = value.map(normalizeApplication);
  const invalid = normalized.find(
    (item) => !item.company || !item.role || !item.appliedDate,
  );

  if (invalid) {
    throw new Error(
      "Each application needs a company, job role, and applied date.",
    );
  }

  const isValidDate = (date) => {
    if (!date) return true;
    const parsed = new Date(`${date}T00:00:00Z`);
    return (
      /^\d{4}-\d{2}-\d{2}$/.test(date) &&
      !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().slice(0, 10) === date
    );
  };

  const invalidDate = normalized.find(
    (item) =>
      !isValidDate(item.appliedDate) ||
      !isValidDate(item.followUpDate),
  );

  if (invalidDate) {
    throw new Error("Applied and follow-up dates must use YYYY-MM-DD format.");
  }

  return normalized;
}

export function mergeImportedApplications(existing, imported) {
  const existingIds = new Set(existing.map((item) => String(item.id)));
  const unique = [];
  let duplicateCount = 0;

  imported.forEach((item) => {
    const id = String(item.id);
    if (existingIds.has(id)) {
      duplicateCount += 1;
    } else {
      existingIds.add(id);
      unique.push(item);
    }
  });

  return {
    applications: [...existing, ...unique],
    duplicateCount,
  };
}

export function downloadFile(content, fileName, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function applicationsToCsv(applications) {
  const columns = [
    "id",
    "company",
    "role",
    "location",
    "salary",
    "status",
    "appliedDate",
    "followUpDate",
    "notes",
    "jobDescription",
    "createdAt",
  ];

  const escapeCsv = (value) => {
    const text = String(value ?? "");
    return `"${text.replaceAll('"', '""')}"`;
  };

  const rows = applications.map((application) =>
    columns.map((column) => escapeCsv(application[column])).join(","),
  );

  return [columns.join(","), ...rows].join("\n");
}
