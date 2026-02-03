import React, { useCallback, useRef, useState } from "react";
import Header from "../components/Header";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import ProgressBar from "../components/ProgressBar";
import "../App.css";

import Snowfall from "react-snowfall";
import { IoMoonSharp, IoSunnySharp } from "react-icons/io5";
import { useTheme } from "../context/ThemeContext";
import useTaskAction from "../hooks/useTaskAction";

function Homepage() {
    const [tasks, setTasks] = useState([]);
    const { darkMode, toggleTheme } = useTheme();
    const inputRef = useRef(null);

    const { addTask, deleteTask } = useTaskAction(setTasks, inputRef);

    const toggleTask = useCallback((id) => {
        setTasks((prev) =>
            prev.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    }, []);

    const completedCount = tasks.filter((t) => t.completed).length;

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

            <div className="card">
                <Header />
                <TaskForm addTask={addTask} />
                <TaskList
                    tasks={tasks}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                />
                <ProgressBar completedCount={completedCount} tasks={tasks} />
            </div>
        </div>
    );
}

export default Homepage;
