import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const INITIAL_FORM = {
  customerName: '',
  mobileNumber: '',
  email: '',
};

export default function CustomerListPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/customers');
      setCustomers(data);
    } catch {
      setError('Failed to fetch customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCustomers(); }, []);

  const openAdd = () => {
    setEditCustomer(null);
    setForm(INITIAL_FORM);
    setError('');
    setShowModal(true);
  };

  const openEdit = (c) => {
    setEditCustomer(c);
    setForm({ ...c });
    setError('');
    setShowModal(true);
  };

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editCustomer) {
        await api.put(`/customers/${editCustomer.id}`, form);
      } else {
        await api.post('/customers', form);
      }
      setShowModal(false);
      fetchCustomers();
    } catch (err) {
      setError(err.response?.data?.message || JSON.stringify(err.response?.data) || 'Error saving customer');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try {
      await api.delete(`/customers/${id}`);
      fetchCustomers();
    } catch {
      alert('Failed to delete customer');
    }
  };

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">👥 Customers</h1>
          <p className="page__subtitle">Manage registered customers</p>
        </div>
        <button className="btn btn--primary" onClick={openAdd} id="add-customer-btn">
          + Add Customer
        </button>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner spinner--lg" />
          <p>Loading customers...</p>
        </div>
      ) : (
        <div className="table-container glass">
          {customers.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state__icon">👤</span>
              <p>No customers found. Add your first customer!</p>
            </div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c, i) => (
                  <tr key={c.id}>
                    <td>{i + 1}</td>
                    <td>
                      <div className="customer-cell">
                        <div className="customer-avatar">{c.customerName[0]?.toUpperCase()}</div>
                        {c.customerName}
                      </div>
                    </td>
                    <td>📞 {c.mobileNumber}</td>
                    <td>✉️ {c.email}</td>
                    <td>
                      <div className="action-btns">
                        <button className="btn btn--secondary btn--xs" onClick={() => openEdit(c)}>✏️</button>
                        <button className="btn btn--danger btn--xs" onClick={() => handleDelete(c.id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal glass" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h2>{editCustomer ? '✏️ Edit Customer' : '➕ Add Customer'}</h2>
              <button className="modal__close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            {error && <div className="alert alert--error">{error}</div>}

            <form onSubmit={handleSubmit} className="modal__form">
              <div className="form-group">
                <label>Full Name</label>
                <input name="customerName" className="form-control" value={form.customerName}
                  onChange={handleChange} required placeholder="Customer name" />
              </div>
              <div className="form-group">
                <label>Mobile Number</label>
                <input name="mobileNumber" className="form-control" value={form.mobileNumber}
                  onChange={handleChange} required placeholder="+91 9876543210" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" className="form-control" value={form.email}
                  onChange={handleChange} required placeholder="email@example.com" />
              </div>

              <div className="modal__footer">
                <button type="button" className="btn btn--ghost" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary" disabled={saving}>
                  {saving ? <span className="spinner" /> : editCustomer ? 'Update' : 'Add Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
