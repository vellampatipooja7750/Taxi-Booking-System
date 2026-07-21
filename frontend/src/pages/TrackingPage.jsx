import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { LOCATIONS_LIST, getLocationName, formatRoute } from '../utils/locationUtils';

export default function TrackingPage() {
  const [taxis, setTaxis] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState('ALL');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [taxisRes, bookingsRes] = await Promise.all([
        api.get('/taxis'),
        api.get('/bookings'),
      ]);
      setTaxis(taxisRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      console.error('Failed to load tracking data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const activeBookings = bookings.filter((b) => b.bookingStatus === 'CONFIRMED');

  const filteredTaxis = selectedLocation === 'ALL'
    ? taxis
    : taxis.filter((t) => t.currentLocation === selectedLocation);

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">📡 Live GPS Tracking</h1>
          <p className="page__subtitle">Real-time taxi fleet distribution & active trip monitoring</p>
        </div>
        <button className="btn btn--secondary btn--sm" onClick={fetchData}>
          🔄 Refresh Feed
        </button>
      </div>

      {/* Location Filter Pills */}
      <div className="filter-tabs" style={{ marginBottom: '24px' }}>
        <button
          className={`filter-tab${selectedLocation === 'ALL' ? ' filter-tab--active' : ''}`}
          onClick={() => setSelectedLocation('ALL')}
        >
          All Stations
        </button>
        {LOCATIONS_LIST.map((loc) => (
          <button
            key={loc.code}
            className={`filter-tab${selectedLocation === loc.code ? ' filter-tab--active' : ''}`}
            onClick={() => setSelectedLocation(loc.code)}
          >
            📍 {loc.name} ({loc.code})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner spinner--lg" />
          <p>Fetching GPS coordinates...</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Station Status Grid */}
          <div className="card-grid">
            {LOCATIONS_LIST.filter(l => selectedLocation === 'ALL' || selectedLocation === l.code).map((loc) => {
              const taxisAtLoc = taxis.filter((t) => t.currentLocation === loc.code);
              const availableCount = taxisAtLoc.filter((t) => t.taxiStatus === 'AVAILABLE').length;

              return (
                <div key={loc.code} className="card glass">
                  <div className="card__header">
                    <div>
                      <span className="badge badge--info badge--lg">Point {loc.code}</span>
                      <h3 style={{ marginTop: '6px', fontSize: '1.2rem' }}>{loc.name}</h3>
                    </div>
                    <span className="badge badge--success">{availableCount} Available</span>
                  </div>
                  <div className="card__body">
                    {taxisAtLoc.length === 0 ? (
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No taxis stationed here</p>
                    ) : (
                      taxisAtLoc.map((t) => (
                        <div key={t.id} className="info-row" style={{ padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                          <span className="info-value">🚕 {t.taxiNumber} ({t.driverName})</span>
                          <span className={`badge badge--sm ${t.taxiStatus === 'AVAILABLE' ? 'badge--success' : 'badge--warning'}`}>
                            {t.taxiStatus}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Trips Monitor */}
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '24px' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>🚨 Active On-Going Trips</h2>
            {activeBookings.length === 0 ? (
              <div className="empty-state" style={{ padding: '30px' }}>
                <p>No active trips in progress right now.</p>
              </div>
            ) : (
              <div className="bookings-list">
                {activeBookings.map((b) => (
                  <div key={b.id} className="booking-card glass-inner" style={{ padding: '16px 20px' }}>
                    <div className="booking-card__header" style={{ borderBottom: 'none', padding: 0 }}>
                      <div>
                        <strong>Trip #{b.id}</strong> — Customer: 👤 {b.customerName || `#${b.customerId}`}
                      </div>
                      <span className="badge badge--info">IN TRANSIT</span>
                    </div>
                    <div style={{ marginTop: '12px', fontSize: '1rem', fontWeight: 600, color: 'var(--accent-secondary)' }}>
                      🗺️ Route: {formatRoute(b.pickupPoint, b.dropPoint)}
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Assigned Taxi: 🚕 {b.taxiNumber} (Driver: {b.driverName} - 📞 {b.driverNumber}) | Fare: ₹{b.fare?.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
