import React, { useState, useEffect } from "react";
import axiosInstance from "../../shared/interceptor";

const TaskForm = ({ onSubmit, onCancel, task = null }) => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        dueDate: "",
        priority: "medium",
        assignedTo: "",
    });
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || "",
                description: task.description || "",
                dueDate: task.dueDate
                    ? new Date(task.dueDate).toISOString().split("T")[0]
                    : "",
                priority: task.priority || "medium",
                assignedTo: task.assignedTo?._id || "",
            });
        }
        fetchUsers();
    }, [task]);

    const fetchUsers = async () => {
        try {
            const response = await axiosInstance.get("/api/users");
            setUsers(response.data);
        } catch (error) {
            console.error("Failed to fetch users:", error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await onSubmit(formData);
        } catch (error) {
            console.error("Form submission error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                />
            </div>

            <div className="form-group">
                <label htmlFor="dueDate">Due Date *</label>
                <input
                    type="date"
                    id="dueDate"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="assignedTo">Assign To</label>
                <select
                    id="assignedTo"
                    name="assignedTo"
                    value={formData.assignedTo}
                    onChange={handleChange}
                >
                    <option value="">Self</option>
                    {users.map((user) => (
                        <option key={user._id} value={user._id}>
                            {user.username} ({user.email})
                        </option>
                    ))}
                </select>
            </div>

            <div
                style={{
                    display: "flex",
                    gap: "1rem",
                    justifyContent: "flex-end",
                }}
            >
                <button
                    type="button"
                    onClick={onCancel}
                    className="btn"
                    style={{ background: "#6c757d", color: "white" }}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                >
                    {loading
                        ? "Saving..."
                        : task
                        ? "Update Task"
                        : "Create Task"}
                </button>
            </div>
        </form>
    );
};

export default TaskForm;
