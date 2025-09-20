import React, { useState, useEffect } from "react";
import axios from "axios";

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await axios.get("/api/users");
            setUsers(response.data);
        } catch (error) {
            console.error(error);
            setError("Failed to fetch users");
        } finally {
            setLoading(false);
        }
    };

    const handleRoleChange = async (userId, newRole) => {
        try {
            const response = await axios.patch(`/api/users/${userId}/role`, {
                role: newRole,
            });
            setUsers(
                users.map((user) =>
                    user._id === userId ? response.data : user
                )
            );
        } catch (error) {
            console.error(error);
            setError("Failed to update user role");
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            await axios.delete(`/api/users/${userId}`);
            setUsers(users.filter((user) => user._id !== userId));
        } catch (error) {
            console.error(error);
            setError("Failed to delete user");
        }
    };

    if (loading) {
        return <div className="loading">Loading users...</div>;
    }

    return (
        <div className="container" style={{ paddingTop: "2rem" }}>
            <h1 style={{ marginBottom: "2rem" }}>User Management</h1>

            {error && <div className="error">{error}</div>}

            <div className="card">
                <h2 style={{ marginBottom: "1rem" }}>
                    All Users ({users.length})
                </h2>

                <div style={{ overflowX: "auto" }}>
                    <table
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            marginTop: "1rem",
                        }}
                    >
                        <thead>
                            <tr style={{ borderBottom: "2px solid #eee" }}>
                                <th
                                    style={{
                                        padding: "12px",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "#333",
                                    }}
                                >
                                    Username
                                </th>
                                <th
                                    style={{
                                        padding: "12px",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "#333",
                                    }}
                                >
                                    Email
                                </th>
                                <th
                                    style={{
                                        padding: "12px",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "#333",
                                    }}
                                >
                                    Role
                                </th>
                                <th
                                    style={{
                                        padding: "12px",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "#333",
                                    }}
                                >
                                    Created
                                </th>
                                <th
                                    style={{
                                        padding: "12px",
                                        textAlign: "left",
                                        fontWeight: "600",
                                        color: "#333",
                                    }}
                                >
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr
                                    key={user._id}
                                    style={{ borderBottom: "1px solid #eee" }}
                                >
                                    <td
                                        style={{
                                            padding: "12px",
                                            color: "#333",
                                        }}
                                    >
                                        {user.username}
                                    </td>
                                    <td
                                        style={{
                                            padding: "12px",
                                            color: "#666",
                                        }}
                                    >
                                        {user.email}
                                    </td>
                                    <td style={{ padding: "12px" }}>
                                        <select
                                            value={user.role}
                                            onChange={(e) =>
                                                handleRoleChange(
                                                    user._id,
                                                    e.target.value
                                                )
                                            }
                                            style={{
                                                padding: "4px 8px",
                                                borderRadius: "4px",
                                                border: "1px solid #ddd",
                                                fontSize: "0.9rem",
                                            }}
                                        >
                                            <option value="user">User</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>
                                    <td
                                        style={{
                                            padding: "12px",
                                            color: "#666",
                                            fontSize: "0.9rem",
                                        }}
                                    >
                                        {new Date(
                                            user.createdAt
                                        ).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </td>
                                    <td style={{ padding: "12px" }}>
                                        <button
                                            onClick={() =>
                                                handleDeleteUser(user._id)
                                            }
                                            className="btn btn-danger"
                                            style={{
                                                padding: "4px 8px",
                                                fontSize: "0.8rem",
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
