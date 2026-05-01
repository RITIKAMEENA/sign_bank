import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/Layout/AdminLayout';
import Modal from '../../components/ui/Modal';
import { useData } from '../../context/DataContext';
import * as store from '../../db/store';
import type { CommandMapping } from '../../db/types';
import './ManageMappings.css';

export default function ManageMappings() {
  const { mappings, gestures, commands, pages, refreshMappings } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'R001' | 'R002'>('R001');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<CommandMapping | null>(null);
  const [form, setForm] = useState({ command_id: '', gesture_id: '', role_id: 'R001' });

  const rolePages = pages.filter(p => p.role_id === activeTab);
  const roleMappings = mappings.filter(m => m.role_id === activeTab && m.user_id === null);

  const getGesture = (gid: string) => gestures.find(g => g.gesture_id === gid);
  const getCommand = (cid: string) => commands.find(c => c.command_id === cid);

  const openEdit = (m: CommandMapping) => {
    setEditing(m);
    setForm({ command_id: m.command_id, gesture_id: m.gesture_id, role_id: m.role_id });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editing) store.updateMapping(editing.map_id, { gesture_id: form.gesture_id });
    refreshMappings();
    setShowModal(false);
  };

  const roleLabel = activeTab === 'R001' ? 'Operator' : 'Viewer';

  return (
    <AdminLayout>
      <div className="manage-page">
        <div className="manage-header">
          <div>
            <h1>Manage Mapping</h1>
            <p>View and edit mapped Gestures.</p>
          </div>
          <button className="back-btn" onClick={() => navigate('/admin/dashboard')}>← Back</button>
        </div>

        <div className="mapping-tabs">
          <button className={`tab-btn ${activeTab === 'R001' ? 'active' : ''}`} onClick={() => setActiveTab('R001')}>Operator</button>
          <button className={`tab-btn ${activeTab === 'R002' ? 'active' : ''}`} onClick={() => setActiveTab('R002')}>Viewer</button>
        </div>

        <div className="mapping-content">
          <h2 className="role-title">{roleLabel}</h2>
          {rolePages.map(page => {
            const pageCommands = commands.filter(c => c.page_id === page.page_id);
            return (
              <div key={page.page_id} className="mapping-section">
                <h3 className="page-title">{page.page_name}</h3>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Command</th>
                      <th>Gesture</th>
                      <th>Gesture Symbol</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageCommands.map(cmd => {
                      const mapping = roleMappings.find(m => m.command_id === cmd.command_id);
                      const gesture = mapping ? getGesture(mapping.gesture_id) : null;
                      return (
                        <tr key={cmd.command_id}>
                          <td>{cmd.command_name}</td>
                          <td>{gesture?.gesture_name || '—'}</td>
                          <td className="symbol-cell">{gesture?.gesture_symbol || '—'}</td>
                          <td>
                            {mapping && (
                              <button className="action-btn edit" onClick={() => openEdit(mapping)}>✏️</button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      </div>

      {showModal && editing && (
        <Modal title="Edit Mapping" onClose={() => setShowModal(false)}>
          <div className="form-group">
            <label>Command</label>
            <input value={getCommand(form.command_id)?.command_name || ''} disabled />
          </div>
          <div className="form-group">
            <label>Gesture</label>
            <select value={form.gesture_id} onChange={e => setForm(f => ({ ...f, gesture_id: e.target.value }))}>
              {gestures.map(g => <option key={g.gesture_id} value={g.gesture_id}>{g.gesture_symbol} {g.gesture_name}</option>)}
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
