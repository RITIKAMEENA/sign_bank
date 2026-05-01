import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/Layout/AdminLayout';
import Modal from '../../components/ui/Modal';
import { useData } from '../../context/DataContext';
import * as store from '../../db/store';
import type { Command } from '../../db/types';
import './ManageTable.css';

export default function ManageCommands() {
  const { commands, pages, refreshCommands } = useData();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Command | null>(null);
  const [form, setForm] = useState({ command_name: '', command_description: '', page_id: 'P001' });

  const openAdd = () => { setEditing(null); setForm({ command_name: '', command_description: '', page_id: pages[0]?.page_id || 'P001' }); setShowModal(true); };
  const openEdit = (c: Command) => { setEditing(c); setForm({ command_name: c.command_name, command_description: c.command_description, page_id: c.page_id }); setShowModal(true); };

  const handleSave = () => {
    if (!form.command_name.trim()) return;
    if (editing) store.updateCommand(editing.command_id, form);
    else store.addCommand(form);
    refreshCommands();
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this command?')) { store.deleteCommand(id); refreshCommands(); }
  };

  const getPageName = (pid: string) => pages.find(p => p.page_id === pid)?.page_name || pid;

  return (
    <AdminLayout>
      <div className="manage-page">
        <div className="manage-header">
          <div>
            <h1>Manage Commands</h1>
            <p>View and edit command</p>
          </div>
          <div className="header-actions">
            <button className="back-btn" onClick={() => navigate('/admin/dashboard')}>← Back</button>
            <button className="add-btn" onClick={openAdd}>+ Add Commands</button>
          </div>
        </div>

        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Command id</th>
                <th>Command name</th>
                <th>Command description</th>
                <th>Page id</th>
                <th>Page name</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {commands.map(c => (
                <tr key={c.command_id}>
                  <td>{c.command_id}</td>
                  <td>{c.command_name}</td>
                  <td>{c.command_description}</td>
                  <td>{c.page_id}</td>
                  <td><strong>{getPageName(c.page_id)}</strong></td>
                  <td className="actions-cell">
                    <button className="action-btn edit" onClick={() => openEdit(c)}>✏️</button>
                    <button className="action-btn delete" onClick={() => handleDelete(c.command_id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={editing ? 'Edit Command' : 'Add Command'} onClose={() => setShowModal(false)}>
          <div className="form-group">
            <label>Command Name</label>
            <input value={form.command_name} onChange={e => setForm(f => ({ ...f, command_name: e.target.value }))} placeholder="e.g. Check Balance" />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input value={form.command_description} onChange={e => setForm(f => ({ ...f, command_description: e.target.value }))} placeholder="e.g. Used to check balance" />
          </div>
          <div className="form-group">
            <label>Page</label>
            <select value={form.page_id} onChange={e => setForm(f => ({ ...f, page_id: e.target.value }))}>
              {pages.map(p => <option key={p.page_id} value={p.page_id}>{p.page_id} - {p.page_name}</option>)}
            </select>
          </div>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn-primary" onClick={handleSave}>Save</button>
          </div>
        </Modal>
      )}
    </AdminLayout>
  );
}
