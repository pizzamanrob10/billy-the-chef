
import { useState } from "react";
import { Link } from "react-router-dom";

const units = {
  Volume: {
    Cups: 236.5882365,
    Tablespoons: 14.78676478125,
    Teaspoons: 4.92892159375,
    Milliliters: 1,
    Liters: 1000,
    "Fluid Ounces": 29.5735295625,
    Pints: 473.176473,
    Quarts: 946.352946,
    Gallons: 3785.411784
  },
  Weight: {
    Grams: 1,
    Kilograms: 1000,
    Ounces: 28.349523125,
    Pounds: 453.59237
  },
  Temperature: {
    Fahrenheit: 1,
    Celsius: 1
  }
};

export default function UnitConverter() {

  const [category, setCategory] = useState("Volume");
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("Cups");
  const [to, setTo] = useState("Tablespoons");

  const availableUnits = Object.keys(units[category]);

  function changeCategory(item) {
    setCategory(item);

    const options = Object.keys(units[item]);

    setFrom(options[0]);
    setTo(options[1]);
    setAmount(item === "Temperature" ? "350" : "1");
  }

  function convert() {
    const value = Number(amount);

    if (
      amount.trim() === "" ||
      !Number.isFinite(value) ||
      (category !== "Temperature" && value < 0)
    ) {
      return null;
    }

    if (category === "Temperature") {
      if (from === to) return value;

      if (from === "Fahrenheit") {
        return (value - 32) * 5 / 9;
      }

      return value * 9 / 5 + 32;
    }

    return value *
      units[category][from] /
      units[category][to];
  }

  const result = convert();

  const cardStyle = {
    background: "white",
    padding: "25px",
    borderRadius: "22px",
    marginBottom: "25px",
    boxShadow: "0 8px 25px #00000015"
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "15px",
    border: "2px solid #b6e4ce",
    borderRadius: "12px",
    fontSize: "18px",
    margin: "10px 0 20px"
  };

  const buttonStyle = {
    background: "#16865d",
    color: "white",
    padding: "15px 20px",
    border: "none",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px"
  };

  return (
    <div
      className="uc-page"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #d7f5e4, #dcecff)",
        color: "#245747",
        fontFamily: "Arial, sans-serif"
      }}
    >

      <header
        className="uc-header"
        style={{
          background: "white",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "15px",
          padding: "20px"
        }}
      >

        <Link
          to="/"
          style={{
            color: "#16865d",
            fontWeight: "bold",
            textDecoration: "none"
          }}
        >
          👨‍🍳 Billy the Chef
        </Link>

        <Link
          to="/dashboard"
          style={{
            color: "#16865d",
            fontWeight: "bold",
            textDecoration: "none"
          }}
        >
          🏠 Dashboard
        </Link>

      </header>

      <main style={{
        maxWidth: "800px",
        margin: "auto",
        padding: "25px 15px"
      }}>

        <section style={{
          textAlign: "center",
          marginBottom: "30px"
        }}>

          <span style={{
            background: "#16865d",
            color: "white",
            padding: "10px 20px",
            borderRadius: "30px",
            fontWeight: "bold"
          }}>
            ✨ BILLY'S KITCHEN TOOLS
          </span>

          <h1>🥄 Cooking Unit Converter</h1>

          <p>
            Convert cooking measurements instantly!
          </p>

        </section>

        <section className="uc-card" style={cardStyle}>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "25px"
          }}>

            {Object.keys(units).map(item => (

              <button
                key={item}
                aria-pressed={category === item}
                style={{
                  ...buttonStyle,
                  flex: 1,
                  background: category === item
                    ? "#16865d"
                    : "#e4f8ed",
                  color: category === item
                    ? "white"
                    : "#16865d"
                }}
                onClick={() => changeCategory(item)}
              >
                {item}
              </button>

            ))}

          </div>

          <label htmlFor="uc-amount">
            <strong>Enter Amount</strong>
          </label>

          <input
            id="uc-amount"
            type="number"
            step="any"
            value={amount}
            style={inputStyle}
            onChange={e => setAmount(e.target.value)}
          />

          <label htmlFor="uc-from">
            <strong>Convert From</strong>
          </label>

          <select
            id="uc-from"
            value={from}
            style={inputStyle}
            onChange={e => setFrom(e.target.value)}
          >

            {availableUnits.map(unit => (
              <option key={unit}>{unit}</option>
            ))}

          </select>

          <label htmlFor="uc-to">
            <strong>Convert To</strong>
          </label>

          <select
            id="uc-to"
            value={to}
            style={inputStyle}
            onChange={e => setTo(e.target.value)}
          >

            {availableUnits.map(unit => (
              <option key={unit}>{unit}</option>
            ))}

          </select>

          <button
            style={{
              ...buttonStyle,
              width: "100%",
              marginBottom: "20px"
            }}
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          >
            🔄 Swap Units
          </button>

          <div
            className="uc-result"
            aria-live="polite"
            style={{
              background: "linear-gradient(135deg, #16865d, #176b72)",
              color: "white",
              padding: "25px",
              borderRadius: "20px",
              textAlign: "center",
              overflowWrap: "anywhere"
            }}
          >

            <h3 style={{ color: "white" }}>
              Converted Measurement
            </h3>

            {result === null ||
             !Number.isFinite(result) ? (

              <p>Enter a valid amount.</p>

            ) : (

              <>
                <h2 style={{
                  fontSize: "clamp(30px, 7vw, 55px)",
                  margin: "10px 0",
                  color: "white"
                }}>
                  {Number(result.toPrecision(8))
                    .toLocaleString("en-US", {
                      maximumFractionDigits: 8
                    })}
                </h2>

                <p>{to}</p>
              </>

            )}

          </div>

          <button
            style={{
              ...buttonStyle,
              width: "100%",
              marginTop: "20px"
            }}
            onClick={() => changeCategory("Volume")}
          >
            ↩ Reset Converter
          </button>

        </section>

        <section className="uc-card" style={cardStyle}>

          <h2>📖 Quick Conversion Guide</h2>

          {[
            "1 cup = 16 tablespoons",
            "1 tablespoon = 3 teaspoons",
            "1 cup ≈ 237 milliliters",
            "1 pound = 16 ounces",
            "1 ounce ≈ 28.35 grams",
            "350°F ≈ 177°C"
          ].map(tip => (

            <p
              key={tip}
              style={{
                background: "#e4f8ed",
                padding: "15px",
                borderRadius: "12px",
                color: "#245747"
              }}
            >
              {tip}
            </p>

          ))}

        </section>

        <section
          className="uc-card"
          style={{
            ...cardStyle,
            background: "#fff6d6",
            textAlign: "center"
          }}
        >

          <h2>💡 Billy's Cooking Tip</h2>

          <p>
            Volume and weight are different.
            A cup of flour does not weigh the
            same as a cup of sugar!
          </p>

          <p>
            This converter uses US customary
            cooking measurements.
          </p>

          <p>
            Always ask a grown-up for help
            with ovens and hot appliances.
          </p>

        </section>

      </main>

      <footer style={{
        background: "white",
        padding: "20px",
        textAlign: "center"
      }}>
        © 2026 Billy the Chef • Version 3.0
      </footer>

    </div>
  );
}
