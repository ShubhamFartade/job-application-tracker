import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import AddApplication from "./AddApplication";

function renderForm({
  applications = [],
  initialEntry = "/add-application",
  onAddApplication = vi.fn(),
  onUpdateApplication = vi.fn(),
} = {}) {
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route
          path="/add-application"
          element={
            <AddApplication
              applications={applications}
              onAddApplication={onAddApplication}
              onUpdateApplication={onUpdateApplication}
            />
          }
        />
        <Route
          path="/edit-application/:id"
          element={
            <AddApplication
              applications={applications}
              onAddApplication={onAddApplication}
              onUpdateApplication={onUpdateApplication}
            />
          }
        />
      </Routes>
    </MemoryRouter>,
  );

  return { onAddApplication, onUpdateApplication };
}

describe("AddApplication", () => {
  it("adds an application with the entered details", async () => {
    const user = userEvent.setup();
    const { onAddApplication } = renderForm();

    await user.type(screen.getByLabelText(/Company Name/i), "TCS");
    await user.type(screen.getByLabelText(/Job Role/i), "Java Developer");
    await user.type(screen.getByLabelText(/Location/i), "Pune");
    await user.type(screen.getByLabelText(/Expected Salary/i), "400000");
    await user.click(screen.getByRole("button", { name: "Save Application" }));

    expect(onAddApplication).toHaveBeenCalledWith(
      expect.objectContaining({
        company: "TCS",
        role: "Java Developer",
        location: "Pune",
        salary: "400000",
        status: "Applied",
      }),
    );
  });

  it("loads an existing application and updates its role", async () => {
    const user = userEvent.setup();
    const application = {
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
    };
    const { onUpdateApplication } = renderForm({
      applications: [application],
      initialEntry: "/edit-application/1",
    });

    await waitFor(() =>
      expect(screen.getByLabelText(/Company Name/i)).toHaveValue("TCS"),
    );

    const roleInput = screen.getByLabelText(/Job Role/i);
    await user.clear(roleInput);
    await user.type(roleInput, "Senior Java Developer");
    await user.click(
      screen.getByRole("button", { name: "Update Application" }),
    );

    expect(onUpdateApplication).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "1",
        company: "TCS",
        role: "Senior Java Developer",
      }),
    );
  });
});
