import React from "react";
import { format } from "date-fns";

const TaskCard = ({ task, onEdit, onDelete, onStatusChange, onView }) => {
    const getPriorityColor = (priority) => {
        const colors = {
            urgent: "#dc3545",
            high: "#fd7e14",
            medium: "#ffc107",
            low: "#28a745",
        };
        return colors[priority] || "#6c757d";
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: "#fff3cd",
            "in-progress": "#d1ecf1",
            completed: "#d4edda",
        };
        return colors[status] || "#e2e3e5";
    };

    const isOverdue =
        new Date(task.dueDate) < new Date() && task.status !== "completed";

    return (
        <div
            className="card"
            style={{
                marginBottom: "0.5rem",
                cursor: "pointer",
                borderLeft: `4px solid ${getPriorityColor(task.priority)}`,
                backgroundColor: isOverdue ? "#fff5f5" : "white",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                }}
            >
                <div 
                    style={{ flex: 1, cursor: "pointer" }}
                    onClick={() => onView(task)}
                >
                    <h4
                        style={{
                            margin: "0 0 0.5rem 0",
                            color: "#333",
                            fontSize: "1rem",
                        }}
                    >
                        {task.title}
                    </h4>

                    {task.description && (
                        <p
                            style={{
                                margin: "0 0 0.5rem 0",
                                color: "#666",
                                fontSize: "0.9rem",
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                            }}
                        >
                            {task.description}
                        </p>
                    )}

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            marginBottom: "0.5rem",
                            flexWrap: "wrap",
                        }}
                    >
                        <span
                            className={`status-${task.status}`}
                            style={{
                                backgroundColor: getStatusColor(task.status),
                                padding: "2px 6px",
                                borderRadius: "3px",
                                fontSize: "0.75rem",
                                fontWeight: "500",
                            }}
                        >
                            {task.status.replace("-", " ").toUpperCase()}
                        </span>

                        <span
                            style={{
                                fontSize: "0.8rem",
                                color: "#666",
                                fontWeight: "500",
                            }}
                        >
                            {task.priority.toUpperCase()}
                        </span>
                    </div>

                    <div
                        style={{
                            fontSize: "0.8rem",
                            color: isOverdue ? "#dc3545" : "#666",
                            fontWeight: isOverdue ? "bold" : "normal",
                        }}
                    >
                        Due: {format(new Date(task.dueDate), "MMM dd, yyyy")}
                    </div>

                    {task.assignedTo && task.assignedTo.username && (
                        <div
                            style={{
                                fontSize: "0.8rem",
                                color: "#666",
                                marginTop: "0.25rem",
                            }}
                        >
                            Assigned to: {task.assignedTo.username}
                        </div>
                    )}
                    
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                        marginLeft: "0.5rem",
                    }}
                >
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onEdit(task);
                        }}
                        className="btn"
                        style={{
                            padding: "4px 8px",
                            fontSize: "0.75rem",
                            background: "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "3px",
                        }}
                    >
                        Edit
                    </button>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(task._id);
                        }}
                        className="btn"
                        style={{
                            padding: "4px 8px",
                            fontSize: "0.75rem",
                            background: "#dc3545",
                            color: "white",
                            border: "none",
                            borderRadius: "3px",
                        }}
                    >
                        Delete
                    </button>

                    {task.status !== "completed" && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onStatusChange(task._id, "completed");
                            }}
                            className="btn"
                            style={{
                                padding: "4px 8px",
                                fontSize: "0.75rem",
                                background: "#28a745",
                                color: "white",
                                border: "none",
                                borderRadius: "3px",
                            }}
                        >
                            Complete
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
