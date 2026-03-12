import { render, screen, fireEvent } from "@testing-library/react";
import Main from "./Main"; // Main.js, jossa Book-section

describe("Book Section in Main Component", () => {
  test("renders the Book heading", () => {
    render(<Main />);
    const heading = screen.getByText(/Book/i);
    expect(heading).toBeInTheDocument();
  });

  test("renders all form fields in Book section", () => {
    render(<Main />);

    // Date input
    expect(screen.getByLabelText(/Choose date/i)).toBeInTheDocument();

    // Time select
    expect(screen.getByLabelText(/Choose time/i)).toBeInTheDocument();

    // Guests input
    expect(screen.getByLabelText(/Number of guests/i)).toBeInTheDocument();

    // Occasion select
    expect(screen.getByLabelText(/Occasion/i)).toBeInTheDocument();

    // Submit button
    expect(screen.getByRole("button", { name: /Make Your reservation/i })).toBeInTheDocument();
  });

  test("submitting the form with valid data shows success popup", () => {
    render(<Main />);

    // Täytetään lomake
    fireEvent.change(screen.getByLabelText(/Choose date/i), { target: { value: "2026-03-15" } });
    fireEvent.change(screen.getByLabelText(/Choose time/i), { target: { value: "18:00" } });
    fireEvent.change(screen.getByLabelText(/Number of guests/i), { target: { value: 4 } });
    fireEvent.change(screen.getByLabelText(/Occasion/i), { target: { value: "Birthday" } });

    // Submit
    fireEvent.click(screen.getByRole("button", { name: /Make Your reservation/i }));

    // Popup näkyy
    const successMessage = screen.getByText(/Reservation successful/i);
    expect(successMessage).toBeInTheDocument();

    // Close button näkyy
    expect(screen.getByText(/Close/i)).toBeInTheDocument();
  });

  test("clicking close button hides the popup", () => {
    render(<Main />);

    // Täytetään ja submit
    fireEvent.change(screen.getByLabelText(/Choose date/i), { target: { value: "2026-03-15" } });
    fireEvent.click(screen.getByRole("button", { name: /Make Your reservation/i }));

    // Sulje popup
    fireEvent.click(screen.getByText(/Close/i));

    // Popup ei enää DOMissa
    expect(screen.queryByText(/Reservation successful/i)).not.toBeInTheDocument();
  });
});