import { useState, useEffect, useCallback } from "react";
import {
  Users,
  Search,
  ShieldCheck,
  UserCheck,
  UserX,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";
import "./UsersManagement.css";

function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/users");
      setUsers(response.data.users || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
  // Start the asynchronous API request when the page loads.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  fetchUsers();
}, [fetchUsers]);

  const displayRole = (role) =>
    role === "Admin" ? "Administrator" : role;

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" ||
      displayRole(user.role) === roleFilter;

    return matchesSearch && matchesRole;
  });

  const activeUsers = users.filter((user) => user.isActive).length;
  const inactiveUsers = users.length - activeUsers;

  const handleRoleChange = async (user) => {
    const newRole =
      user.role === "Community Member"
        ? "Emergency Responder"
        : user.role === "Emergency Responder"
        ? "Community Member"
        : null;

    if (!newRole) return;

    const confirmed = window.confirm(
      `Change ${user.fullName}'s role to ${newRole}?`
    );

    if (!confirmed) return;

    try {
      await api.patch(`/users/${user.id}`, {
        role: newRole,
      });

      setMessage("User role updated successfully.");
      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update user role."
      );
    }
  };

  const handleStatusChange = async (user) => {
    const newStatus = !user.isActive;

    const confirmed = window.confirm(
      `${newStatus ? "Activate" : "Deactivate"} ${user.fullName}'s account?`
    );

    if (!confirmed) return;

    try {
      await api.patch(`/users/${user.id}`, {
        isActive: newStatus,
      });

      setMessage("Account status updated successfully.");
      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update account status."
      );
    }
  };

  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.fullName}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/users/${user.id}`);

      setMessage("User deleted successfully.");
      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete user."
      );
    }
  };

  return (
    <div className="users-page">

      {/* Page Heading */}
      <div className="users-heading">
        <div>
          <h1>User Management</h1>
          <p>Manage registered users and their account permissions.</p>
        </div>

        <button className="users-refresh" onClick={fetchUsers}>
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="users-stats">

        <div className="users-stat-card">
          <div className="users-stat-icon">
            <Users size={22} />
          </div>
          <div>
            <p>Total Users</p>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon active">
            <UserCheck size={22} />
          </div>
          <div>
            <p>Active Users</p>
            <h2>{activeUsers}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon inactive">
            <UserX size={22} />
          </div>
          <div>
            <p>Inactive Users</p>
            <h2>{inactiveUsers}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon admin">
            <ShieldCheck size={22} />
          </div>
          <div>
            <p>Administrators</p>
            <h2>
              {users.filter((user) => user.role === "Admin").length}
            </h2>
          </div>
        </div>

      </div>

      {/* Messages */}
      {message && (
        <div className="users-message">{message}</div>
      )}

      {error && (
        <div className="users-error">{error}</div>
      )}

      {/* User Table */}
      <div className="users-panel">

        <div className="users-toolbar">

          <div>
            <h3>Registered Users</h3>
            <p>View and manage platform accounts.</p>
          </div>

          <div className="users-filters">

            <div className="users-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="All">All Roles</option>
              <option value="Administrator">Administrator</option>
              <option value="Emergency Responder">
                Emergency Responder
              </option>
              <option value="Community Member">
                Community Member
              </option>
            </select>

          </div>
        </div>

        {loading ? (
          <div className="users-empty">Loading users...</div>
        ) : filteredUsers.length === 0 ? (
          <div className="users-empty">No users found.</div>
        ) : (

          <div className="users-table-wrapper">
            <table className="users-table">

              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (

                  <tr key={user.id}>

                    <td>
                      <div className="users-identity">
                        <div className="users-avatar">
                          {user.fullName
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>{user.fullName}</strong>
                          <span>{user.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={`role-badge ${
                        user.role === "Admin"
                          ? "role-admin"
                          : user.role === "Emergency Responder"
                          ? "role-responder"
                          : "role-member"
                      }`}>
                        {displayRole(user.role)}
                      </span>
                    </td>

                    <td>
                      <span className={`status-badge ${
                        user.isActive ? "status-active" : "status-inactive"
                      }`}>
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "—"}
                    </td>

                    <td>
                      <div className="users-actions">

                        {user.role !== "Admin" && (
                          <>
                            <button
                              className="user-action edit"
                              title="Change role"
                              onClick={() => handleRoleChange(user)}
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              className="user-action status"
                              title={user.isActive ? "Deactivate" : "Activate"}
                              onClick={() => handleStatusChange(user)}
                            >
                              {user.isActive
                                ? <UserX size={16} />
                                : <UserCheck size={16} />}
                            </button>

                            <button
                              className="user-action delete"
                              title="Delete user"
                              onClick={() => handleDelete(user)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </>
                        )}

                        {user.role === "Admin" && (
                          <span className="protected-user">
                            <ShieldCheck size={16} />
                            Protected
                          </span>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

        <div className="users-footer">
          Showing {filteredUsers.length} of {users.length} users
        </div>

      </div>
    </div>
  );
}

export default UsersManagement;