import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { LOCATIONS_LIST, getLocationName, formatRoute, formatDate, formatTime, formatToInputDisplay, parseFromInputDisplay } from '../utils/locationUtils';

export default function NewBookingPage() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    customerId: '',
    pickupPoint: 'A',
    dropPoint: 'B',
    pickupTime: '',
    acType: 'AC',
    requestedSeats: 1,
  });
  const [confirmation, setConfirmation] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [displayTime, setDisplayTime] = useState('');
  const hiddenInputRef = useRef(null);

  useEffect(() => {
    api.get('/customers').then(({ data }) => setCustomers(data));
  }, []);

  // Sync state from raw pickupTime to human-readable dd-MM-yyyy HH:mm format
  useEffect(() => {
    if (form.pickupTime) {
      setDisplayTime(formatToInputDisplay(form.pickupTime));
    } else {
      setDisplayTime('');
    }
  }, [form.pickupTime]);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleDisplayChange = (e) => {
    const val = e.target.value;
    setDisplayTime(val);

    // Try parsing user's input on-the-fly
    const parsed = parseFromInputDisplay(val);
    if (parsed) {
      setForm((p) => ({ ...p, pickupTime: parsed }));
    }
  };

  const handlePickerChange = (e) => {
    const val = e.target.value; // YYYY-MM-DDTHH:mm
    setForm((p) => ({ ...p, pickupTime: val }));
  };

  const triggerPicker = () => {
    if (hiddenInputRef.current) {
      try {
        hiddenInputRef.current.showPicker();
      } catch (err) {
        hiddenInputRef.current.focus();
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!form.pickupTime) {
      setError('Please select or type a valid pickup date and time in dd-MM-yyyy HH:mm format.');
      setLoading(false);
      return;
    }

    const selectedTime = new Date(form.pickupTime);
    const now = new Date();
    // Allow up to 10 minutes in the past to account for local clock delay or time spent filling the form
    if (selectedTime < new Date(now.getTime() - 10 * 60 * 1000)) {
      setError('Pickup date and time cannot be in the past.');
      setLoading(false);
      return;
    }
    try {
      const payload = {
        ...form,
        customerId: Number(form.customerId),
        requestedSeats: Number(form.requestedSeats),
        pickupTime: form.pickupTime,
      };
      const { data } = await api.post('/bookings', payload);
      setConfirmation(data);
    } catch (err) {
      setError(err.response?.data?.message || JSON.stringify(err.response?.data) || 'Booking failed. No taxi available?');
    } finally {
      setLoading(false);
    }
  };

  const getMinDateTime = () => {
    const now = new Date();
    const tzOffset = now.getTimezoneOffset() * 60000;
    // Set min to 10 minutes ago so the user can select the current time or a minute ago without validation error
    return new Date(now.getTime() - tzOffset - 10 * 60 * 1000).toISOString().slice(0, 16);
  };

  if (confirmation) {
    return (
      <div className="page page--centered">
        <div className="confirmation-card glass">
          <div className="confirmation-card__icon">✅</div>
          <h1 className="confirmation-card__title">Booking Confirmed!</h1>
          <p className="confirmation-card__subtitle">Your taxi has been assigned</p>

          <div className="confirmation-details">
            <div className="confirm-row">
              <span>Booking ID</span>
              <strong>#{confirmation.id}</strong>
            </div>
            <div className="confirm-row">
              <span>Route</span>
              <strong>{formatRoute(confirmation.pickupPoint, confirmation.dropPoint)}</strong>
            </div>
            <div className="confirm-row">
              <span>Pickup Date & Time</span>
              <strong>📅 {formatDate(confirmation.pickupTime)} {formatTime(confirmation.pickupTime)}</strong>
            </div>
            <div className="confirm-row">
              <span>Taxi</span>
              <strong>🚕 {confirmation.taxiNumber}</strong>
            </div>
            <div className="confirm-row">
              <span>Driver</span>
              <strong>👤 {confirmation.driverName}</strong>
            </div>
            <div className="confirm-row">
              <span>Driver Contact</span>
              <strong>📞 {confirmation.driverNumber}</strong>
            </div>
            <div className="confirm-row">
              <span>Pickup Location</span>
              <strong>📍 {getLocationName(confirmation.pickupPoint)} ({confirmation.pickupPoint})</strong>
            </div>
            <div className="confirm-row">
              <span>Drop Location</span>
              <strong>🏁 {getLocationName(confirmation.dropPoint)} ({confirmation.dropPoint})</strong>
            </div>
            <div className="confirm-row confirm-row--highlight">
              <span>Estimated Fare</span>
              <strong className="fare-amount">₹{confirmation.fare?.toFixed(2)}</strong>
            </div>
          </div>

          <div className="confirmation-card__actions">
            <button className="btn btn--primary" onClick={() => navigate('/bookings')}>
              View All Bookings
            </button>
            <button className="btn btn--ghost" onClick={() => setConfirmation(null)}>
              Book Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">➕ Book Taxi</h1>
          <p className="page__subtitle">Select pickup and drop locations — nearest available taxi assigned automatically</p>
        </div>
      </div>

      {error && <div className="alert alert--error" style={{ marginBottom: '1.5rem' }}>{error}</div>}

      <div className="booking-form-container glass">
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-grid form-grid--2">
            <div className="form-group form-group--full">
              <label htmlFor="customerId">Customer</label>
              <select id="customerId" name="customerId" className="form-control"
                value={form.customerId} onChange={handleChange} required>
                <option value="">-- Select Customer --</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.customerName} ({c.email})</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="pickupPoint">Pickup Location</label>
              <select id="pickupPoint" name="pickupPoint" className="form-control"
                value={form.pickupPoint} onChange={handleChange} required>
                {LOCATIONS_LIST.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.name} (Point {loc.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dropPoint">Drop Location</label>
              <select id="dropPoint" name="dropPoint" className="form-control"
                value={form.dropPoint} onChange={handleChange} required>
                {LOCATIONS_LIST.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.name} (Point {loc.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="pickupTime">Pickup Date & Time</label>
              <div style={{ display: 'flex', gap: '8px', position: 'relative' }}>
                <input
                  id="pickupTime"
                  type="text"
                  className="form-control"
                  placeholder="dd-MM-yyyy HH:mm (e.g. 21-07-2026 15:30)"
                  value={displayTime}
                  onChange={handleDisplayChange}
                  required
                />
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={triggerPicker}
                  style={{ padding: '0 15px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  title="Open Date & Time Picker"
                >
                  📅
                </button>
                <input
                  ref={hiddenInputRef}
                  type="datetime-local"
                  value={form.pickupTime}
                  onChange={handlePickerChange}
                  min={getMinDateTime()}
                  style={{
                    position: 'absolute',
                    opacity: 0,
                    pointerEvents: 'none',
                    width: 0,
                    height: 0,
                    bottom: 0,
                    right: 0
                  }}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="acType">Taxi Type</label>
              <select id="acType" name="acType" className="form-control"
                value={form.acType} onChange={handleChange}>
                <option value="AC">AC (Air Conditioned)</option>
                <option value="NON_AC">Non-AC</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="requestedSeats">Number of Seats</label>
              <input id="requestedSeats" name="requestedSeats" type="number"
                min="1" max="10" className="form-control"
                value={form.requestedSeats} onChange={handleChange} required />
            </div>
          </div>

          <div className="fare-info glass-inner">
            <span>💡 Active Route: <strong>{formatRoute(form.pickupPoint, form.dropPoint)}</strong> — Fare automatically computed based on location distance.</span>
          </div>

          <button type="submit" className="btn btn--primary btn--lg" disabled={loading}>
            {loading ? (
              <><span className="spinner" /> Finding nearest taxi...</>
            ) : (
              '🚖 Book Taxi'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
