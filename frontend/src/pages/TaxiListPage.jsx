import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { LOCATIONS_LIST, getLocationName } from '../utils/locationUtils';

const INITIAL_FORM = {
  taxiNumber: '',
  driverName: '',
  driverNumber: '',
  currentLocation: 'A',
  freeTime: '',
  acType: 'AC',
  seatCapacity: 4,
  taxiStatus: 'AVAILABLE',
};

export default function TaxiListPage() {
  const [taxis, setTaxis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editTaxi, setEditTaxi] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchTaxis = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/taxis');
      setTaxis(data);
    } catch {
      setError('Failed to fetch taxis');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTaxis(); }, []);

  const openAdd = () => {
    setEditTaxi(null);
    setForm(INITIAL_FORM);
    setError('');
    setShowModal(true);
  };

  const openEdit = (taxi) => {
    setEditTaxi(taxi);
    setForm({ ...taxi });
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
      if (editTaxi) {
        await api.put(`/taxis/${editTaxi.id}`, form);
      } else {
        await api.post('/taxis', form);
      }
      setShowModal(false);
      fetchTaxis();
    } catch (err) {
      setError(err.response?.data?.message || JSON.stringify(err.response?.data) || 'Error saving taxi');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this taxi?')) return;
    try {
      await api.delete(`/taxis/${id}`);
      fetchTaxis();
    } catch {
      alert('Failed to delete taxi');
    }
  };

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">🚖 Taxi Fleet Management</h1>
          <p className="page__subtitle">Manage taxis, active locations, and status</p>
        </div>
        <button className="btn btn--primary" onClick={openAdd} id="add-taxi-btn">
          + Add Taxi
        </button>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner spinner--lg" />
          <p>Loading taxis...</p>
        </div>
      ) : (
        <div className="card-grid">
          {taxis.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state__icon">🚕</span>
              <p>No taxis found. Add your first taxi!</p>
            </div>
          ) : (
            taxis.map((taxi) => (
              <div key={taxi.id} className="card glass">
                <div className="card__header">
                  <span className="badge badge--lg">{taxi.taxiNumber}</span>
                  <span className={`badge ${taxi.taxiStatus === 'AVAILABLE' ? 'badge--success' : 'badge--warning'}`}>
                    {taxi.taxiStatus}
                  </span>
                </div>
                <div className="card__body">
                  <div className="info-row">
                    <span className="info-label">Driver</span>
                    <span className="info-value">👤 {taxi.driverName}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Contact</span>
                    <span className="info-value">📞 {taxi.driverNumber}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Current Station</span>
                    <span className="info-value">📍 {getLocationName(taxi.currentLocation)} {taxi.currentLocation ? `(${taxi.currentLocation})` : '—'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Type</span>
                    <span className="info-value">
                      <span className={`badge badge--sm ${taxi.acType === 'AC' ? 'badge--info' : ''}`}>
                        {taxi.acType}
                      </span>
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Seats</span>
                    <span className="info-value">💺 {taxi.seatCapacity}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Earnings</span>
                    <span className="info-value earnings">₹{(taxi.totalEarnings || 0).toFixed(2)}</span>
                  </div>
                </div>
                <div className="card__actions">
                  <button className="btn btn--secondary btn--sm" onClick={() => openEdit(taxi)}>
                    ✏️ Edit
                  </button>
                  <button className="btn btn--danger btn--sm" onClick={() => handleDelete(taxi.id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal glass" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h2>{editTaxi ? '✏️ Edit Taxi' : '➕ Add Taxi'}</h2>
              <button className="modal__close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            {error && <div className="alert alert--error">{error}</div>}

            <form onSubmit={handleSubmit} className="modal__form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Taxi Number</label>
                  <input name="taxiNumber" className="form-control" value={form.taxiNumber}
                    onChange={handleChange} required placeholder="e.g. KA01AB1234" />
                </div>
                <div className="form-group">
                  <label>Driver Name</label>
                  <input name="driverName" className="form-control" value={form.driverName}
                    onChange={handleChange} required placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label>Driver Number</label>
                  <input name="driverNumber" className="form-control" value={form.driverNumber}
                    onChange={handleChange} required placeholder="Mobile number" />
                </div>
                <div className="form-group">
                  <label>Current Station</label>
                  <select name="currentLocation" className="form-control" value={form.currentLocation} onChange={handleChange}>
                    {LOCATIONS_LIST.map((loc) => (
                      <option key={loc.code} value={loc.code}>
                        {loc.name} (Point {loc.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Free Time</label>
                  <input name="freeTime" className="form-control" value={form.freeTime}
                    onChange={handleChange} placeholder="e.g. 10:00 AM" />
                </div>
                <div className="form-group">
                  <label>AC Type</label>
                  <select name="acType" className="form-control" value={form.acType} onChange={handleChange}>
                    <option value="AC">AC</option>
                    <option value="NON_AC">Non-AC</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Seat Capacity</label>
                  <input name="seatCapacity" type="number" min="1" max="20" className="form-control"
                    value={form.seatCapacity} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select name="taxiStatus" className="form-control" value={form.taxiStatus} onChange={handleChange}>
                    <option value="AVAILABLE">Available</option>
                    <option value="BOOKED">Booked</option>
                  </select>
                </div>
              </div>

              <div className="modal__footer">
                <button type="button" className="btn btn--ghost" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary" disabled={saving}>
                  {saving ? <span className="spinner" /> : editTaxi ? 'Update Taxi' : 'Add Taxi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
