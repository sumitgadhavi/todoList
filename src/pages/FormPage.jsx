import React, { useReducer } from "react";
import Snowfall from "react-snowfall";
import { IoMoonSharp, IoSunnySharp } from "react-icons/io5";
import { useTheme } from "../context/ThemeContext";
import "../App.css";

const initialState = { name: "", email: "", submitted: false };

function reducer(state, action) {
  switch (action.type) {
    case "CHANGE":
      return { ...state, [action.field]: action.value };
    case "SUBMIT":
      return { ...state, submitted: true };
    default:
      return state;
  }
}

function FormPage() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { darkMode, toggleTheme } = useTheme();

  const handleChange = (e) =>
    dispatch({ type: "CHANGE", field: e.target.name, value: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: "SUBMIT" });

    console.log(state);
    
  };

  return (
    <div className={`form-app-container ${darkMode ? "dark" : "light"}`}>
      {darkMode ? (
        <IoSunnySharp className="icon" onClick={toggleTheme} />
      ) : (
        <IoMoonSharp className="icon" onClick={toggleTheme} />
      )}

      <Snowfall
        color="white"
        snowflakeCount={200}
        style={{
          position: "fixed",
          width: "100%",
          height: "100%",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div className="form-card">
        <h2 className="form-title">User Form</h2>

        <form onSubmit={handleSubmit} className="form-inputs">
          <input
            name="name"
            placeholder="Name"
            value={state.name}
            onChange={handleChange}
            className="form-field"
          />

          <input
            name="email"
            placeholder="Email"
            value={state.email}
            onChange={handleChange}
            className="form-field"
          />

          <button type="submit" className="form-submit">
            Submit
          </button>
        </form>

        {state.submitted && (
          <div className="form-output">
            <p>Name: {state.name}</p>
            <p>Email: {state.email}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FormPage;
