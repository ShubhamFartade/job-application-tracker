import { describe, expect, it } from "vitest";
import {
  applicationsToCsv,
  loadApplications,
  mergeImportedApplications,
  saveApplications,
  STORAGE_KEY,
  validateImportedApplications,
} from "./applicationData";

describe("applicationData utilities", () => {
  it("persists and loads application data", () => {
    const applications = [
      {
        id: "1",
        company: "TCS",
        role: "Java Developer",
        appliedDate: "2026-12-18",
      },
    ];

    expect(saveApplications(applications)).toBe(true);
    expect(loadApplications()).toEqual({
      applications: [
        expect.objectContaining({
          id: "1",
          company: "TCS",
          role: "Java Developer",
          status: "Applied",
        }),
      ],
      error: null,
    });
  });

  it("preserves corrupted JSON and creates a recovery backup", () => {
    const corrupted = "{invalid-json";
    localStorage.setItem(STORAGE_KEY, corrupted);

    const result = loadApplications();

    expect(result.applications).toEqual([]);
    expect(result.error).toContain("recovery copy");
    expect(localStorage.getItem(STORAGE_KEY)).toBe(corrupted);
    expect(localStorage.getItem("applications.corrupted-backup")).toBe(
      corrupted,
    );
  });

  it("preserves stored data with a non-array JSON format", () => {
    const invalidFormat = JSON.stringify({ company: "TCS" });
    localStorage.setItem(STORAGE_KEY, invalidFormat);

    const result = loadApplications();

    expect(result.applications).toEqual([]);
    expect(result.error).toContain("invalid format");
    expect(localStorage.getItem(STORAGE_KEY)).toBe(invalidFormat);
    expect(localStorage.getItem("applications.corrupted-backup")).toBe(
      invalidFormat,
    );
  });

  it("validates imported records and merges unique IDs", () => {
    const imported = validateImportedApplications([
      {
        id: "1",
        company: "TCS",
        role: "Java Developer",
        appliedDate: "2026-12-18",
      },
      {
        id: "2",
        company: "Infosys",
        role: "QA Engineer",
        appliedDate: "2026-12-17",
      },
    ]);

    const result = mergeImportedApplications(
      [{ id: "1", company: "Existing" }],
      imported,
    );

    expect(result.duplicateCount).toBe(1);
    expect(result.applications).toHaveLength(2);
    expect(result.applications[1].company).toBe("Infosys");
  });

  it("creates escaped CSV output", () => {
    const csv = applicationsToCsv([
      {
        id: "1",
        company: 'A "Quoted" Company',
        role: "Developer",
        location: "",
        salary: "",
        status: "Applied",
        appliedDate: "2026-12-18",
        followUpDate: "",
        notes: 'First line\nSecond line',
        jobDescription: "",
        createdAt: "2026-12-18T00:00:00.000Z",
      },
    ]);

    expect(csv).toContain('"A ""Quoted"" Company"');
    expect(csv).toContain('"First line\nSecond line"');
  });
});
