import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

it("renders autofill form without crashing", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  expect(div.textContent).toContain("Autofill Contact Form");
  ReactDOM.unmountComponentAtNode(div);
});
