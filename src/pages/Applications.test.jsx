import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Applications from "./Applications";

const applications = [
  {
    id: "1",
    company: "TCS",
    role: "Java Developer",
    location: "Pune",
    salary: "400000",
    status: "Applied",
    appliedDate: "2026-12-18",
    followUpDate: "",
    notes: "",
    jobDescription: "",
    createdAt: "2026-12-18T00:00:00.000Z",
  },
  {
    id: "2",
    company: "Infosys",
    role: "QA Engineer",
    location: "Remote",
    salary: "300000",
    status: "Interview",
    appliedDate: "2026-12-17",
    followUpDate: "",
    notes: "",
    jobDescription: "",
    createdAt: "2026-12-17T00:00:00.000Z",
  },
  {
    id: "3",
    company: "Wipro",
    role: "React Developer",
    location: "Mumbai",
    salary: "350000",
    status: "Shortlisted",
    appliedDate: "2026-12-16",
    followUpDate: "",
    notes: "",
    jobDescription: "",
    createdAt: "2026-12-16T00:00:00.000Z",
  },
];

function renderApplications(overrides = {}) {
  const props = {
    applications,
    onDeleteApplication: vi.fn(),
    onUpdateStatus: vi.fn(),
    onImportApplications: vi.fn(),
    onToast: vi.fn(),
    ...overrides,
  };

  const result = render(
    <MemoryRouter>
      <Applications {...props} />
    </MemoryRouter>,
  );

  return { ...result, props };
}

function readBlob(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(blob);
  });
}

describe("Applications", () => {
  beforeEach(() => {
    vi.spyOn(URL, "createObjectURL").mockImplementation(() => "blob:test");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  });

  it("searches by company or role", async () => {
    const user = userEvent.setup();
    renderApplications();

    await user.type(
      screen.getByLabelText(/Search company or role/i),
      "infosys",
    );

    expect(screen.getByText("Infosys")).toBeInTheDocument();
    expect(screen.queryByText("TCS")).not.toBeInTheDocument();
  });

  it("filters applications by status", async () => {
    const user = userEvent.setup();
    renderApplications();

    await user.selectOptions(screen.getByLabelText("Status"), "Interview");

    expect(screen.getByText("Infosys")).toBeInTheDocument();
    expect(screen.queryByText("TCS")).not.toBeInTheDocument();
  });

  it("updates an application status directly from the table", async () => {
    const user = userEvent.setup();
    const { props } = renderApplications();

    await user.selectOptions(
      screen.getByLabelText("Status for TCS"),
      "Selected",
    );

    expect(props.onUpdateStatus).toHaveBeenCalledWith("1", "Selected");
  });

  it("deletes an application after confirmation", async () => {
    const user = userEvent.setup();
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);
    const { props } = renderApplications();
    const tcsRow = screen.getByText("TCS").closest("tr");

    await user.click(
      within(tcsRow).getByRole("button", { name: "Delete" }),
    );

    expect(confirmSpy).toHaveBeenCalled();
    expect(props.onDeleteApplication).toHaveBeenCalledWith("1");
  });

  it("imports valid JSON records and skips duplicate IDs", async () => {
    const { container, props } = renderApplications();
    const file = new File(
      [
        JSON.stringify([
          {
            id: "1",
            company: "Duplicate",
            role: "Duplicate Role",
            appliedDate: "2026-12-18",
          },
          {
            id: "4",
            company: "Accenture",
            role: "Cloud Engineer",
            location: "Bangalore",
            appliedDate: "2026-12-15",
          },
        ]),
      ],
      "applications.json",
      { type: "application/json" },
    );
    Object.defineProperty(file, "text", {
      value: vi.fn().mockResolvedValue(
        JSON.stringify([
          {
            id: "1",
            company: "Duplicate",
            role: "Duplicate Role",
            appliedDate: "2026-12-18",
          },
          {
            id: "4",
            company: "Accenture",
            role: "Cloud Engineer",
            location: "Bangalore",
            appliedDate: "2026-12-15",
          },
        ]),
      ),
    });

    fireEvent.change(container.querySelector('input[type="file"]'), {
      target: { files: [file] },
    });

    await waitFor(() =>
      expect(props.onImportApplications).toHaveBeenCalledWith([
        expect.objectContaining({
          id: "4",
          company: "Accenture",
          role: "Cloud Engineer",
        }),
      ]),
    );
    expect(props.onToast).toHaveBeenCalledWith(
      "1 imported; 1 duplicate ID(s) skipped.",
      "warning",
    );
  });

  it("exports JSON and CSV downloads", async () => {
    const user = userEvent.setup();
    renderApplications();

    await user.click(screen.getByRole("button", { name: "Export JSON" }));
    expect(URL.createObjectURL).toHaveBeenCalledWith(
      expect.objectContaining({ type: "application/json" }),
    );
    const jsonBlob = URL.createObjectURL.mock.calls[0][0];
    expect(JSON.parse(await readBlob(jsonBlob))).toEqual(applications);

    await user.click(screen.getByRole("button", { name: "Export CSV" }));
    expect(URL.createObjectURL).toHaveBeenCalledWith(
      expect.objectContaining({ type: "text/csv;charset=utf-8" }),
    );
    const csvBlob = URL.createObjectURL.mock.calls[1][0];
    const csv = await readBlob(csvBlob);
    expect(csv).toContain("id,company,role,location");
    expect(csv).toContain('"TCS","Java Developer","Pune"');
  });
});
