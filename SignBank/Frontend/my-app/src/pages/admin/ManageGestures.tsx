import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/Layout/AdminLayout';
import Modal from '../../components/ui/Modal';
import { useData } from '../../context/DataContext';
import * as store from '../../db/store';
import type { Gesture } from '../../db/types';
import './ManageTable.css';

export default function ManageGestures() {
  const { gestures, refreshGestures } = useData();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Gesture | null>(null);
  const [form, setForm] = useState({ gesture_name: '', gesture_symbol: '' });

  const openAdd = () => { setEditing(null); setForm({ gesture_name: '', gesture_symbol: '' }); setShowModal(true); };
  const openEdit = (g: Gesture) => { setEditing(g); setForm({ gesture_name: g.gesture_name, gesture_symbol: g.gesture_symbol }); setShowModal(true); };

  const handleSave = () => {
    if (!form.gesture_name.trim()) return;
    if (editing) {
      store.updateGesture(editing.gesture_id, form);
    } else {
      store.addGesture(form);
    }
    refreshGestures();
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this gesture?')) { store.deleteGesture(id); refreshGestures(); }
  };

  return (
    <AdminLayout>
      <div className="manage-page">
        <div className="manage-header">
          <div>
            <h1>Manage Gestures</h1>
            <p>View and edit Gestures.</p>
          </div>
          <div className="header-actions">
            <button className="back-btn" onClick={() => navigate('/admin/dashboard')}>← Back</button>
            <button className="add-btn" onClick={openAdd}>+ Add gestures</button>
          </div>
        </div>

        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Label</th>
                <th>Gesture id</th>
                <th>Gesture name</th>
                <th>Gesture symbol</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {gestures.map((g, i) => (
                <tr key={g.gesture_id}>
                  <td>{i + 1}</td>
                  <td>{g.gesture_id}</td>
                  <td>{g.gesture_name}</td>
                  <td className="symbol-cell">{g.gesture_symbol}</td>
                  <td className="actions-cell">
                    <button className="action-btn edit" onClick={() => openEdit(g)} title="Edit">✏️</button>
                    <button className="action-btn delete" onClick={() => handleDelete(g.gesture_id)} title="Delete">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={editing ? 'Edit Gesture' : 'Add Gesture'} onClose={() => setShowModal(false)}>
          <div className="form-group">
            <label>Gesture Name</label>
            <input value={form.gesture_name} onChange={e => setForm(f => ({ ...f, gesture_name: e.target.value }))} placeholder="e.g. One Finger" />
          </div>
          <div className="form-group">
            <label>Gesture Symbol (emoji)</label>
            <input value={form.gesture_symbol} onChange={e => setForm(f => ({ ...f, gesture_symbol: e.target.value }))} placeholder="e.g. ☝️" />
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
