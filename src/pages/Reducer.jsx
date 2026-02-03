import React, { useReducer } from "react";
import { IoMoonSharp, IoSunnySharp } from "react-icons/io5";
import Snowfall from "react-snowfall";
import { useTheme } from "../context/ThemeContext";
import "../App.css";

const initialState = { count: 0 };

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };
        case "decrement":
            return { count: state.count - 1 };
        case "reset":
            return initialState;
        default:
            throw new Error;
    }
}

function Reducer() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const { darkMode, toggleTheme } = useTheme();

    return (
        <div className={`app-container ${darkMode ? "dark" : "light"}`}>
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

            <div className="reducer-card">
                <h2 className="reducer-title">Counter</h2>

                <div className="reducer-count">{state.count}</div>

                <div className="reducer-actions">
                    <button onClick={() => dispatch({ type: "increment" })}>
                        +
                    </button>
                    <button onClick={() => dispatch({ type: "decrement" })}>
                        −
                    </button>
                    <button
                        className="reset"
                        onClick={() => dispatch({ type: "reset" })}
                    >
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Reducer;
