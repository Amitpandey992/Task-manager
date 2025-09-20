import React from "react";
import { format } from "date-fns";
import TaskForm from "./TaskForm";

const TaskModal = ({ onClose, onSubmit, task, title, readOnly = false }) => {
    const handleSubmit = (formData) => {
        onSubmit(formData);
    };

    if (readOnly && task) {
        return (
            <div className="modal">
                <div className="modal-content">
                    <div className="modal-header">
                        <h2>{title}</h2>
                        <button className="close-btn" onClick={onClose}>
                            ×
                        </button>
                    </div>

                    <div style={{ marginBottom: "1rem" }}>
                        <h3 style={{ marginBottom: "0.5rem", color: "#333" }}>
                            {task.title}
                        </h3>

                        {task.description && (
                            <div style={{ marginBottom: "1rem" }}>
                                <strong>Description:</strong>
                                <p
                                    style={{
                                        marginTop: "0.25rem",
                                        color: "#666",
                                    }}
                                >
                                    {task.description}
                                </p>
                            </div>
                        )}

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit, minmax(200px, 1fr))",
                                gap: "1rem",
                                marginBottom: "1rem",
                            }}
                        >
                            <div>
                                <strong>Due Date:</strong>
                                <p
                                    style={{
                                        margin: "0.25rem 0",
                                        color: "#666",
                                    }}
                                >
                                    {format(
                                        new Date(task.dueDate),
                                        "MMM dd, yyyy"
                                    )}
                                </p>
                            </div>

                            <div>
                                <strong>Priority:</strong>
                                <p
                                    style={{
                                        margin: "0.25rem 0",
                                        color: "#666",
                                        textTransform: "capitalize",
                                    }}
                                >
                                    {task.priority}
                                </p>
                            </div>

                            <div>
                                <strong>Status:</strong>
                                <p
                                    style={{
                                        margin: "0.25rem 0",
                                        color: "#666",
                                        textTransform: "capitalize",
                                    }}
                                >
                                    {task.status.replace("-", " ")}
                                </p>
                            </div>

                            {task.assignedTo && (
                                <div>
                                    <strong>Assigned To:</strong>
                                    <p
                                        style={{
                                            margin: "0.25rem 0",
                                            color: "#666",
                                        }}
                                    >
                                        {task.assignedTo.username}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div>
                            <strong>Created:</strong>
                            <p style={{ margin: "0.25rem 0", color: "#666" }}>
                                {format(
                                    new Date(task.createdAt),
                                    "MMM dd, yyyy HH:mm"
                                )}
                            </p>
                        </div>
                    </div>

                    <div
                        style={{ display: "flex", justifyContent: "flex-end" }}
                    >
                        <button className="btn btn-primary" onClick={onClose}>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="modal">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button className="close-btn" onClick={onClose}>
                        ×
                    </button>
                </div>

                <TaskForm
                    onSubmit={handleSubmit}
                    onCancel={onClose}
                    task={task}
                />
            </div>
        </div>
    );
};

export default TaskModal;
