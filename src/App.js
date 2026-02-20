import React from "react";
import "./App.css";

function App() {
  return (
    <main className="App">
      <section className="autofill-card">
        <h1>Autofill Contact Form</h1>
        <p>
          This form is ready for browser autofill with first name, last name,
          and U.S. address directions.
        </p>

        <form className="autofill-form">
          <label htmlFor="first-name">First Name</label>
          <input
            id="first-name"
            name="firstName"
            type="text"
            autoComplete="given-name"
            placeholder="Jane"
          />

          <label htmlFor="last-name">Last Name</label>
          <input
            id="last-name"
            name="lastName"
            type="text"
            autoComplete="family-name"
            placeholder="Doe"
          />

          <label htmlFor="street-address">Street Address</label>
          <input
            id="street-address"
            name="streetAddress"
            type="text"
            autoComplete="street-address"
            placeholder="123 Main St"
          />

          <label htmlFor="address-line2">Address Directions</label>
          <input
            id="address-line2"
            name="addressLine2"
            type="text"
            autoComplete="address-line2"
            placeholder="Apartment, suite, building, floor"
          />

          <div className="row">
            <div>
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                type="text"
                autoComplete="address-level2"
                placeholder="Houston"
              />
            </div>

            <div>
              <label htmlFor="state">State</label>
              <input
                id="state"
                name="state"
                type="text"
                autoComplete="address-level1"
                placeholder="TX"
              />
            </div>
          </div>

          <div className="row">
            <div>
              <label htmlFor="zip">ZIP Code</label>
              <input
                id="zip"
                name="zip"
                type="text"
                autoComplete="postal-code"
                placeholder="77058"
              />
            </div>

            <div>
              <label htmlFor="country">Country</label>
              <input
                id="country"
                name="country"
                type="text"
                autoComplete="country-name"
                defaultValue="United States"
              />
            </div>
          </div>
        </form>
      </section>
    </main>
  );
}

export default App;
