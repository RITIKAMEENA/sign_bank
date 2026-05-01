import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/Layout/AdminLayout';
import Modal from '../../components/ui/Modal';
import { useData } from '../../context/DataContext';
import * as store from '../../db/store';
import type { Page } from '../../db/types';
import './ManageTable.css';

export default function ManagePages() {
  const { pages, refreshPages } = useData();
  const navigate = useNavigate();
  const roles = store.getRoles().filter(r => r.role_name !== 'admin');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Page | null>(null);
  const [form, setForm] = useState({ page_name: '', role_id: 'R001' });

  const openAdd = () => { setEditing(null); setForm({ page_name: '', role_id: 'R001' }); setShowModal(true); };
  const openEdit = (p: Page) => { setEditing(p); setForm({ page_name: p.page_name, role_id: p.role_id }); setShowModal(true); };

  const handleSave = () => {
    if (!form.page_name.trim()) return;
    if (editing) store.updatePage(editing.page_id, form);
    else store.addPage(form);
    refreshPages();
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this page?')) { store.deletePage(id); refreshPages(); }
  };

  return (
    <AdminLayout>
      <div className="manage-page">
        <div className="manage-header">
          <div>
            <h1>Manage Pages</h1>
            <p>View and edit Pages.</p>
          </div>
          <div className="header-actions">
            <button className="back-btn" onClick={() => navigate('/admin/dashboard')}>← Back</button>
            <button className="add-btn" onClick={openAdd}>+ Add Pages</button>
          </div>
        </div>

        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Page id</th>
                <th>Page Name</th>
                <th>Role id</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {pages.map(p => (
                <tr key={p.page_id}>
                  <td>{p.page_id}</td>
                  <td>{p.page_name}</td>
                  <td>{p.role_id}</td>
                  <td className="actions-cell">
                    <button className="action-btn edit" onClick={() => openEdit(p)}>✏️</button>
                    <button className="action-btn delete" onClick={() => handleDelete(p.page_id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={editing ? 'Edit Page' : 'Add Page'} onClose={() => setShowModal(false)}>
          <div className="form-group">
            <label>Page Name</label>
            <input value={form.page_name} onChange={e => setForm(f => ({ ...f, page_name: e.target.value }))} placeholder="e.g. Operator Dashboard" />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select value={form.role_id} onChange={e => setForm(f => ({ ...f, role_id: e.target.value }))}>
              {roles.map(r => <option key={r.role_id} value={r.role_id}>{r.role_id} - {r.role_name}</option>)}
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
