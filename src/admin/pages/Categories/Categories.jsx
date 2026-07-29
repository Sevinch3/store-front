import React, { useState, useEffect } from 'react';
import { FolderTree } from 'lucide-react';
import DataTable from '../../components/DataTable/DataTable';
import Modal from '../../components/Modal/Modal';
import { categoriesAdminAPI } from '../../services/adminApi';
import './Categories.css';

const emptyForm = { name: '', description: '', parent_id: '', sort_order: 0 };

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await categoriesAdminAPI.getAll();
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name, description: cat.description || '', parent_id: cat.parent_id || '', sort_order: cat.sort_order || 0 });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editing) {
        await categoriesAdminAPI.update(editing.id, form);
      } else {
        await categoriesAdminAPI.create(form);
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.detail || 'Xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`"${cat.name}" kategoriyasini o'chirishni tasdiqlaysizmi?`)) return;
    try {
      await categoriesAdminAPI.remove(cat.id);
      load();
    } catch (err) {
      alert(err.response?.data?.detail || "O'chirishda xatolik yuz berdi");
    }
  };

  const columns = [
    { key: 'name', header: 'Nomi', render: (row) => (
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {row.image ? <img src={row.image} alt="" className="table-thumb" /> : <FolderTree size={18} style={{ opacity: 0.5 }} />}
        {row.name}
      </span>
    ) },
    { key: 'description', header: 'Tavsif', render: (row) => row.description || '—' },
    { key: 'product_count', header: 'Mahsulotlar soni' },
  ];

  const parentOptions = categories.filter((c) => !editing || c.id !== editing.id);

  return (
    <div className="categories-container">
      <div className="page-header">
        <div>
          <h1>Kategoriyalar</h1>
          <p>Mahsulotlaringizni kategoriyalarga ajrating.</p>
        </div>
      </div>

      <div className="glass-panel content-panel">
        <DataTable
          columns={columns}
          data={categories}
          loading={loading}
          onAdd={openAdd}
          addLabel="Kategoriya qo'shish"
          onEdit={openEdit}
          onDelete={handleDelete}
          searchPlaceholder="Kategoriya qidirish..."
          emptyMessage="Hozircha kategoriyalar qo'shilmagan"
        />
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Kategoriyani tahrirlash' : "Yangi kategoriya"}>
        <form className="crud-form" onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}
          <div className="form-group">
            <label>Nomi *</label>
            <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label>Tavsif</label>
            <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Ota-kategoriya</label>
              <select value={form.parent_id} onChange={(e) => setForm((f) => ({ ...f, parent_id: e.target.value }))}>
                <option value="">— Yo'q (asosiy) —</option>
                {parentOptions.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Tartib raqami</label>
              <input type="number" value={form.sort_order} onChange={(e) => setForm((f) => ({ ...f, sort_order: e.target.value }))} />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Bekor qilish</button>
            <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saqlanmoqda...' : 'Saqlash'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Categories;
