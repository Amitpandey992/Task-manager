import React, { useState, useEffect, useCallback } from "react";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";
import axiosInstance from "../../shared/interceptor";

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [selectedTask, setSelectedTask] = useState(null);
    const [filters] = useState({
        status: "",
        priority: "",
    });
    const [visibleTasksPerPriority, setVisibleTasksPerPriority] = useState({
        urgent: 2,
        high: 2,
        medium: 2,
        low: 2,
    });

    const priorityColumns = [
        { id: "urgent", title: "Urgent", color: "#dc3545" },
        { id: "high", title: "High", color: "#fd7e14" },
        { id: "medium", title: "Medium", color: "#ffc107" },
        { id: "low", title: "Low", color: "#28a745" },
    ];

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);

            const response = await axiosInstance.get("/api/tasks");
            setTasks(response.data.tasks);
        } catch (error) {
            console.error(error);
            setError("Failed to fetch tasks");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTasks();
    }, [filters.status, filters.priority, fetchTasks]);

    const handleCreateTask = async (taskData) => {
        try {
            const response = await axiosInstance.post("/api/tasks", taskData);
            setTasks([response.data, ...tasks]);
            setShowTaskForm(false);
        } catch (error) {
            console.error(error);
            setError("Failed to create task");
        }
    };

    const handleUpdateTask = async (taskId, taskData) => {
        try {
            const response = await axiosInstance.put(
                `/api/tasks/${taskId}`,
                taskData
            );
            setTasks(
                tasks.map((task) =>
                    task._id === taskId ? response.data : task
                )
            );
            setEditingTask(null);
        } catch (error) {
            console.error(error);
            setError("Failed to update task");
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await axiosInstance.delete(`/api/tasks/${taskId}`);
            setTasks(tasks.filter((task) => task._id !== taskId));
        } catch (error) {
            console.error(error);
            setError("Failed to delete task");
        }
    };

    const handleStatusChange = async (taskId, status) => {
        try {
            const response = await axiosInstance.patch(
                `/api/tasks/${taskId}/status`,
                {
                    status,
                }
            );
            setTasks(
                tasks.map((task) =>
                    task._id === taskId ? response.data : task
                )
            );
        } catch (error) {
            console.error(error);
            setError("Failed to update task status");
        }
    };

    const getTasksByPriority = (priority) => {
        return tasks.filter((task) => task.priority === priority);
    };

    const getVisibleTasksByPriority = (priority) => {
        const allTasks = getTasksByPriority(priority);
        const visibleCount = visibleTasksPerPriority[priority];
        return allTasks.slice(0, visibleCount);
    };

    const handleLoadMore = (priority) => {
        setVisibleTasksPerPriority((prev) => ({
            ...prev,
            [priority]: prev[priority] + 3,
        }));
    };

    if (loading) {
        return (
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "100vh",
                    fontFamily:
                        "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                }}
            >
                <div
                    style={{
                        background: "rgba(255, 255, 255, 0.95)",
                        backdropFilter: "blur(10px)",
                        padding: "2rem 3rem",
                        borderRadius: "20px",
                        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                        textAlign: "center",
                    }}
                >
                    <div
                        style={{
                            width: "40px",
                            height: "40px",
                            border: "4px solid #f3f3f3",
                            borderTop: "4px solid #667eea",
                            borderRadius: "50%",
                            animation: "spin 1s linear infinite",
                            margin: "0 auto 1rem auto",
                        }}
                    ></div>
                    <p
                        style={{
                            color: "#333",
                            fontSize: "1.1rem",
                            fontWeight: "600",
                            margin: 0,
                        }}
                    >
                        Loading tasks...
                    </p>
                </div>
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div
            className="container"
            style={{
                paddingTop: "2rem",
                minHeight: "100vh",
                fontFamily:
                    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "end",
                    alignItems: "center",
                    marginBottom: "2rem",
                    padding: "0 1rem",
                }}
            >
                <button
                    onClick={() => setShowTaskForm(true)}
                    style={{
                        background: "linear-gradient(45deg, #ff6b6b, #ee5a24)",
                        color: "white",
                        border: "none",
                        padding: "12px 24px",
                        borderRadius: "12px",
                        fontSize: "1rem",
                        fontWeight: "600",
                        cursor: "pointer",
                        boxShadow: "0 4px 15px rgba(255, 107, 107, 0.4)",
                        transition: "all 0.3s ease",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                    }}
                    onMouseOver={(e) => {
                        e.target.style.transform = "translateY(-2px)";
                        e.target.style.boxShadow =
                            "0 6px 20px rgba(255, 107, 107, 0.6)";
                    }}
                    onMouseOut={(e) => {
                        e.target.style.transform = "translateY(0)";
                        e.target.style.boxShadow =
                            "0 4px 15px rgba(255, 107, 107, 0.4)";
                    }}
                >
                    + Create New Task
                </button>
            </div>

            {error && (
                <div
                    style={{
                        background: "rgba(255, 107, 107, 0.1)",
                        border: "1px solid #ff6b6b",
                        color: "#ff6b6b",
                        padding: "12px 16px",
                        borderRadius: "8px",
                        margin: "0 1rem 2rem 1rem",
                        textAlign: "center",
                        fontWeight: "500",
                    }}
                >
                    {error}
                </div>
            )}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    gap: "1.5rem",
                    padding: "0 1rem",
                }}
            >
                {priorityColumns.map((column) => (
                    <div
                        key={column.id}
                        style={{
                            background: "rgba(255, 255, 255, 0.95)",
                            backdropFilter: "blur(10px)",
                            borderRadius: "20px",
                            padding: "24px",
                            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            minHeight: "500px",
                            transition: "all 0.3s ease",
                            position: "relative",
                            overflow: "hidden",
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform =
                                "translateY(-5px)";
                            e.currentTarget.style.boxShadow =
                                "0 12px 40px rgba(0, 0, 0, 0.15)";
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow =
                                "0 8px 32px rgba(0, 0, 0, 0.1)";
                        }}
                    >
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                height: "4px",
                                background: `linear-gradient(90deg, ${column.color}, ${column.color}88)`,
                                borderRadius: "20px 20px 0 0",
                            }}
                        />
                        <h3
                            style={{
                                color: column.color,
                                marginBottom: "1.5rem",
                                textAlign: "center",
                                fontSize: "1.5rem",
                                fontWeight: "700",
                                textTransform: "uppercase",
                                letterSpacing: "1px",
                                position: "relative",
                            }}
                        >
                            {column.title}
                            <span
                                style={{
                                    display: "block",
                                    fontSize: "0.9rem",
                                    fontWeight: "500",
                                    color: "#666",
                                    marginTop: "4px",
                                    textTransform: "none",
                                    letterSpacing: "0.5px",
                                }}
                            >
                                {getTasksByPriority(column.id).length} tasks
                            </span>
                        </h3>

                        <div
                            style={{
                                minHeight: "350px",
                                borderRadius: "12px",
                                padding: "16px",
                                background: "rgba(248, 250, 252, 0.8)",
                                border: "1px solid rgba(0, 0, 0, 0.05)",
                            }}
                        >
                            {getVisibleTasksByPriority(column.id).map(
                                (task) => {
                                    if (!task || !task._id) return null;
                                    return (
                                        <TaskCard
                                            key={task._id}
                                            task={task}
                                            onEdit={setEditingTask}
                                            onDelete={handleDeleteTask}
                                            onStatusChange={handleStatusChange}
                                            onView={setSelectedTask}
                                        />
                                    );
                                }
                            )}
                            {getTasksByPriority(column.id).length >
                                visibleTasksPerPriority[column.id] && (
                                <button
                                    onClick={() => handleLoadMore(column.id)}
                                    style={{
                                        width: "100%",
                                        padding: "12px 16px",
                                        marginTop: "16px",
                                        background: `linear-gradient(135deg, ${column.color}, ${column.color}dd)`,
                                        color: "white",
                                        border: "none",
                                        borderRadius: "12px",
                                        cursor: "pointer",
                                        fontSize: "14px",
                                        fontWeight: "600",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.5px",
                                        boxShadow: `0 4px 15px ${column.color}40`,
                                        transition: "all 0.3s ease",
                                        position: "relative",
                                        overflow: "hidden",
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.transform =
                                            "translateY(-2px)";
                                        e.target.style.boxShadow = `0 6px 20px ${column.color}60`;
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.transform =
                                            "translateY(0)";
                                        e.target.style.boxShadow = `0 4px 15px ${column.color}40`;
                                    }}
                                >
                                    <span
                                        style={{
                                            position: "relative",
                                            zIndex: 1,
                                        }}
                                    >
                                        Load more... (
                                        {getTasksByPriority(column.id).length -
                                            visibleTasksPerPriority[
                                                column.id
                                            ]}{" "}
                                        remaining)
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {showTaskForm && (
                <TaskModal
                    onClose={() => setShowTaskForm(false)}
                    onSubmit={handleCreateTask}
                    title="Create New Task"
                />
            )}

            {editingTask && (
                <TaskModal
                    onClose={() => setEditingTask(null)}
                    onSubmit={(data) => handleUpdateTask(editingTask._id, data)}
                    task={editingTask}
                    title="Edit Task"
                />
            )}

            {selectedTask && (
                <TaskModal
                    onClose={() => setSelectedTask(null)}
                    task={selectedTask}
                    title="Task Details"
                    readOnly
                />
            )}
        </div>
    );
};

export default Dashboard;
