import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

function renderApp(initialEntry = "/") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
}

describe("App", () => {
  it("persists a new application to LocalStorage", async () => {
    const user = userEvent.setup();
    renderApp("/add-application");

    await user.type(screen.getByLabelText(/Company Name/i), "TCS");
    await user.type(screen.getByLabelText(/Job Role/i), "Java Developer");
    await user.click(screen.getByRole("button", { name: "Save Application" }));

    await waitFor(() =>
      expect(
        JSON.parse(localStorage.getItem("applications")),
      ).toEqual([
        expect.objectContaining({
          company: "TCS",
          role: "Java Developer",
        }),
      ]),
    );
  });

  it("shows recovery feedback without overwriting corrupted storage", async () => {
    const corrupted = "{invalid-json";
    localStorage.setItem("applications", corrupted);

    renderApp("/");

    expect(
      await screen.findByText(/recovery copy was saved/i),
    ).toBeInTheDocument();
    expect(localStorage.getItem("applications")).toBe(corrupted);
    expect(localStorage.getItem("applications.corrupted-backup")).toBe(
      corrupted,
    );
  });
});
