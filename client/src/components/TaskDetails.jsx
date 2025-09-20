import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import axiosInstance from "../../shared/interceptor";

const TaskDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchTask();
    }, [id]);

    const fetchTask = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get(`/api/tasks/${id}`);
            setTask(response.data);
        } catch (error) {
            console.error(error);
            setError("Failed to fetch task details");
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (status) => {
        try {
            const response = await axiosInstance.patch(`/api/tasks/${id}/status`, {
                status,
            });
            setTask(response.data);
        } catch (error) {
            console.error(error);
            setError("Failed to update task status");
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await axios.delete(`/api/tasks/${id}`);
            navigate("/");
        } catch (error) {
            console.error(error);
            setError("Failed to delete task");
        }
    };

    if (loading) {
        return <div className="loading">Loading task details...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    if (!task) {
        return <div className="error">Task not found</div>;
    }

    return (
        <div className="container" style={{ paddingTop: "2rem" }}>
            <div style={{ marginBottom: "2rem" }}>
                <button
                    className="btn"
                    onClick={() => navigate("/")}
                    style={{ marginBottom: "1rem" }}
                >
                    ← Back to Dashboard
                </button>
            </div>

            <div className="card">
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "2rem",
                    }}
                >
                    <h1 style={{ margin: 0, color: "#333" }}>{task.title}</h1>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button
                            className="btn btn-danger"
                            onClick={handleDelete}
                        >
                            Delete Task
                        </button>
                    </div>
                </div>

                {task.description && (
                    <div style={{ marginBottom: "2rem" }}>
                        <h3 style={{ marginBottom: "0.5rem", color: "#333" }}>
                            Description
                        </h3>
                        <p style={{ color: "#666", lineHeight: "1.6" }}>
                            {task.description}
                        </p>
                    </div>
                )}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "2rem",
                        marginBottom: "2rem",
                    }}
                >
                    <div>
                        <h4 style={{ marginBottom: "0.5rem", color: "#333" }}>
                            Due Date
                        </h4>
                        <p style={{ color: "#666" }}>
                            {new Date(task.dueDate).toLocaleDateString(
                                "en-US",
                                {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                }
                            )}
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: "0.5rem", color: "#333" }}>
                            Priority
                        </h4>
                        <span
                            style={{
                                padding: "4px 12px",
                                borderRadius: "20px",
                                fontSize: "0.9rem",
                                fontWeight: "500",
                                textTransform: "uppercase",
                                backgroundColor:
                                    task.priority === "urgent"
                                        ? "#dc3545"
                                        : task.priority === "high"
                                        ? "#fd7e14"
                                        : task.priority === "medium"
                                        ? "#ffc107"
                                        : "#28a745",
                                color: "white",
                            }}
                        >
                            {task.priority}
                        </span>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: "0.5rem", color: "#333" }}>
                            Status
                        </h4>
                        <select
                            value={task.status}
                            onChange={(e) => handleStatusChange(e.target.value)}
                            style={{
                                padding: "8px 12px",
                                borderRadius: "4px",
                                border: "1px solid #ddd",
                                fontSize: "0.9rem",
                            }}
                        >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    {task.assignedTo && (
                        <div>
                            <h4
                                style={{
                                    marginBottom: "0.5rem",
                                    color: "#333",
                                }}
                            >
                                Assigned To
                            </h4>
                            <p style={{ color: "#666" }}>
                                {task.assignedTo.username}
                            </p>
                        </div>
                    )}
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: "2rem",
                        paddingTop: "2rem",
                        borderTop: "1px solid #eee",
                    }}
                >
                    <div>
                        <h4 style={{ marginBottom: "0.5rem", color: "#333" }}>
                            Created
                        </h4>
                        <p style={{ color: "#666", fontSize: "0.9rem" }}>
                            {new Date(task.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                }
                            )}
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: "0.5rem", color: "#333" }}>
                            Last Updated
                        </h4>
                        <p style={{ color: "#666", fontSize: "0.9rem" }}>
                            {new Date(task.updatedAt).toLocaleDateString(
                                "en-US",
                                {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                }
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskDetails;
