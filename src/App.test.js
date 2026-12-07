import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("buying a ticket updates header count and available stock", () => {
  render(<App />);
  expect(screen.getByLabelText("0 tickets")).toBeInTheDocument();
  expect(screen.getByText("70")).toBeInTheDocument(); // Avengers stock

  fireEvent.click(screen.getAllByRole("button", { name: "Buy Ticket" })[0]);

  expect(screen.getByLabelText("1 tickets")).toBeInTheDocument();
  expect(screen.getByText("69")).toBeInTheDocument();
});

test("sold-out movies cannot be bought", () => {
  render(<App />);
  screen
    .getAllByRole("button", { name: "Sold Out" })
    .forEach((b) => expect(b).toBeDisabled());
});
