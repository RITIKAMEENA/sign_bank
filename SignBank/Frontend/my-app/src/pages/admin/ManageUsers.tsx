import { useState } from "react";
import AdminLayout from "../../components/Layout/AdminLayout";
import Modal from "../../components/ui/Modal";
import { useData } from "../../context/DataContext";
import * as store from "../../db/store";
import type { User } from "../../db/types";
import "./ManageTable.css";

export default function ManageUsers() {
  const { users, refreshUsers } = useData();
  const roles = store.getRoles().filter((r) => r.role_name !== "admin");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState({ username: "", email: "", role_id: "R001" });

  const openAdd = () => { setEditing(null); setForm({ username: "", email: "", role_id: "R001" }); setShowModal(true); };
  const openEdit = (u: User) => { setEditing(u); setForm({ username: u.username, email: u.email, role_id: u.role_id }); setShowModal(true); };

  const handleSave = () => {
    if (!form.username.trim()) return;
    if (editing) {
      store.updateUser(editing.user_id, { username: form.username, email: form.email, role_id: form.role_id });
    } else {
      store.addUser({ username: form.username, email: form.email, role_id: form.role_id, password_hash: "DEFAULT", gesture_hash: "" });
    }
    refreshUsers();
    setShowModal(false);
  };

  const handleDelete = (id: string) => { if (confirm("Delete this user?")) { store.deleteUser(id); refreshUsers(); } };
  const getRoleName = (rid: string) => store.getRoles().find((r) => r.role_id === rid)?.role_name || rid;

  return (
    <AdminLayout>
      <div className="manage-page">
        <div className="manage-header">
          <div>
            <h1>Manage Users</h1>
            <p>New users must set their own password on first login.</p>
          </div>
          <button className="add-btn" onClick={openAdd}>+ Add User</button>
        </div>
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>User ID</th><th>Username</th><th>Email</th><th>Role</th><th>Password Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.user_id}>
                  <td>{u.user_id}</td>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                  <td><span className={`badge ${getRoleName(u.role_id)}`}>{getRoleName(u.role_id)}</span></td>
                  <td>{u.password_hash === "DEFAULT" ? <span className="status-pill pending">Not Set</span> : <span className="status-pill active">Set</span>}</td>
                  <td className="actions-cell">
                    <button className="action-btn edit" onClick={() => openEdit(u)}>Edit</button>
                    <button className="action-btn delete" onClick={() => handleDelete(u.user_id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showModal && (
        <Modal title={editing ? "Edit User" : "Add User"} onClose={() => setShowModal(false)}>
          <div className="form-group">
            <label>Username (4-digit ID)</label>
            <input value={form.username} onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))} placeholder="e.g. 1003" disabled={!!editing} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="user@signbank.com" />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select value={form.role_id} onChange={(e) => setForm((f) => ({ ...f, role_id: e.target.value }))}>
              {roles.map((r) => <option key={r.role_id} value={r.role_id}>{r.role_name}</option>)}
            </select>
          </div>
          <p className="info-note">Password defaults to DEFAULT. User sets it on first login.</p>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn-primary" onClick={handleSave}>Save</button>
          </div>
        </Modal>
      )}
    </AdminLayout>
  );
}
