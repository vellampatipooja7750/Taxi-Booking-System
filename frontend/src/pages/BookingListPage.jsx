import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { formatRoute, formatDate, formatTime, getLocationName } from '../utils/locationUtils';

const STATUS_COLORS = {
  CONFIRMED: 'badge--info',
  COMPLETED: 'badge--success',
  CANCELLED: 'badge--error',
};

export default function BookingListPage() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter state
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');
  const [taxiFilter, setTaxiFilter] = useState('ALL');
  
  // Sorting state
  const [sortBy, setSortBy] = useState('pickupTime');
  const [sortOrder, setSortOrder] = useState('desc');

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/bookings');
      setBookings(data);
    } catch {
      console.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.put(`/bookings/${id}/cancel`);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const handleComplete = async (id) => {
    if (!window.confirm('Mark this booking as completed?')) return;
    try {
      await api.put(`/bookings/${id}/complete`);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to complete booking');
    }
  };

  /**
   * Calculates fallback drop time (pickupTime + 1hr) if dropTime is null
   */
  const getDropTimeIso = (b) => {
    if (b.dropTime) return b.dropTime;
    if (!b.pickupTime) return null;
    const pDate = new Date(b.pickupTime);
    pDate.setHours(pDate.getHours() + 1);
    return pDate.toISOString();
  };

  // Get unique taxi numbers from current bookings to feed the filter dropdown
  const uniqueTaxiNumbers = Array.from(
    new Set(bookings.map((b) => b.taxiNumber).filter(Boolean))
  );

  // Filter bookings
  const filteredBookings = bookings.filter((b) => {
    // 1. Search text (Booking ID, Customer Name, or Taxi Number)
    const query = searchText.toLowerCase().trim();
    if (query) {
      const matchId = b.id?.toString().includes(query);
      const matchCustomer = b.customerName?.toLowerCase().includes(query) || b.customerId?.toString().includes(query);
      const matchTaxi = b.taxiNumber?.toLowerCase().includes(query);
      if (!matchId && !matchCustomer && !matchTaxi) return false;
    }

    // 2. Status Filter
    if (statusFilter !== 'ALL' && b.bookingStatus !== statusFilter) return false;

    // 3. Date Filter (matching pickupTime date part YYYY-MM-DD)
    if (dateFilter) {
      if (!b.pickupTime) return false;
      const bDate = b.pickupTime.split('T')[0];
      if (bDate !== dateFilter) return false;
    }

    // 4. Taxi Filter
    if (taxiFilter !== 'ALL' && b.taxiNumber !== taxiFilter) return false;

    return true;
  });

  // Sort bookings
  const sortedBookings = [...filteredBookings].sort((x, y) => {
    let valX, valY;
    if (sortBy === 'pickupTime') {
      valX = x.pickupTime ? new Date(x.pickupTime).getTime() : 0;
      valY = y.pickupTime ? new Date(y.pickupTime).getTime() : 0;
    } else if (sortBy === 'dropTime') {
      const dropX = getDropTimeIso(x);
      const dropY = getDropTimeIso(y);
      valX = dropX ? new Date(dropX).getTime() : 0;
      valY = dropY ? new Date(dropY).getTime() : 0;
    } else if (sortBy === 'fare') {
      valX = x.fare || 0;
      valY = y.fare || 0;
    }

    if (valX < valY) return sortOrder === 'asc' ? -1 : 1;
    if (valX > valY) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const getStatusAnimClass = (status) => {
    if (status === 'COMPLETED') return 'pulse-green';
    if (status === 'CONFIRMED') return 'glow-blue';
    if (status === 'CANCELLED') return 'fade-red';
    return '';
  };

  if (loading) {
    return (
      <div className="page page-fade-in">
        {/* Animated Taxi Loop in Header */}
        <div className="taxi-anim-container">
          <span className="taxi-anim-car">🚕💨 🏁</span>
        </div>

        <div className="page__header">
          <div>
            <h1 className="page__title taxi-theme-title">📋 Booking History</h1>
            <p className="page__subtitle">Loading your bookings...</p>
          </div>
        </div>

        {/* Shimmering Skeleton for Filter Panel */}
        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-lg)', marginBottom: '24px' }}>
          <div className="skeleton-row" style={{ width: '100%', height: '60px' }} />
        </div>

        {/* Shimmering Skeleton for Table */}
        <div className="taxi-theme-container">
          <div className="taxi-theme-header">
            <h2 style={{ fontSize: '1.2rem', color: '#FFC107' }}>Bookings Fleet Logs</h2>
          </div>
          <div style={{ padding: '24px' }}>
            {[1, 2, 3, 4, 5].map((idx) => (
              <div key={idx} className="skeleton-row" style={{ animationDelay: `${idx * 0.15}s` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-fade-in">
      {/* Animated Taxi Loop */}
      <div className="taxi-anim-container">
        <span className="taxi-anim-car">🚕💨 🏁</span>
      </div>

      <div className="page__header" style={{ marginBottom: '20px' }}>
        <div>
          <h1 className="page__title taxi-theme-title">📋 Booking History</h1>
          <p className="page__subtitle">{bookings.length} logs found in system</p>
        </div>
        <button
          className="btn btn--primary taxi-theme-btn-action"
          onClick={() => navigate('/bookings/new')}
          style={{ background: '#FFC107', color: '#212121', fontWeight: 'bold' }}
        >
          🚖 Book New Ride
        </button>
      </div>

      {/* Advanced Search & Filters Dashboard Panel */}
      <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-lg)', marginBottom: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {/* Search Box */}
          <div className="form-group">
            <label style={{ fontSize: '0.85rem', color: '#FFC107', fontWeight: 600 }}>🔍 Search Logs</label>
            <input
              type="text"
              className="taxi-theme-search-bar"
              placeholder="Booking ID, Customer Name, Cab..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <div className="form-group">
            <label style={{ fontSize: '0.85rem', color: '#FFC107', fontWeight: 600 }}>🚦 Booking Status</label>
            <select
              className="form-control taxi-theme-filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="CONFIRMED">Ongoing / Confirmed</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          {/* Date Picker Filter */}
          <div className="form-group">
            <label style={{ fontSize: '0.85rem', color: '#FFC107', fontWeight: 600 }}>📅 Pickup Date</label>
            <input
              type="date"
              className="form-control taxi-theme-filter-select"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>

          {/* Taxi Filter */}
          <div className="form-group">
            <label style={{ fontSize: '0.85rem', color: '#FFC107', fontWeight: 600 }}>🚕 Filter by Cab</label>
            <select
              className="form-control taxi-theme-filter-select"
              value={taxiFilter}
              onChange={(e) => setTaxiFilter(e.target.value)}
            >
              <option value="ALL">All Cabs</option>
              {uniqueTaxiNumbers.map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Sorting */}
          <div className="form-group">
            <label style={{ fontSize: '0.85rem', color: '#FFC107', fontWeight: 600 }}>🔃 Sort & Order</label>
            <select
              className="form-control taxi-theme-filter-select"
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field);
                setSortOrder(order);
              }}
            >
              <option value="pickupTime-desc">Pickup Time (Newest)</option>
              <option value="pickupTime-asc">Pickup Time (Oldest)</option>
              <option value="dropTime-desc">Drop Time (Latest)</option>
              <option value="dropTime-asc">Drop Time (Earliest)</option>
              <option value="fare-desc">Fare (High to Low)</option>
              <option value="fare-asc">Fare (Low to High)</option>
            </select>
          </div>
        </div>
      </div>

      {sortedBookings.length === 0 ? (
        /* Empty State with Taxi Illustration & Redirect button */
        <div className="empty-state glass row-slide-up" style={{ padding: '54px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: '4.5rem', marginBottom: '16px', filter: 'drop-shadow(0 0 12px #FFC107)' }}>🚕🚕</div>
          <h2 style={{ color: '#FFC107', marginBottom: '8px', fontWeight: 800 }}>No bookings found.</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Book your first taxi to see your booking history.</p>
          <button
            className="btn btn--primary taxi-theme-btn-action"
            onClick={() => navigate('/bookings/new')}
            style={{ marginTop: '24px', background: '#FFC107', color: '#212121', fontWeight: 'bold' }}
          >
            Book Taxi Now
          </button>
        </div>
      ) : (
        /* Modern Card Container and Glassmorphism Table */
        <div className="taxi-theme-container row-slide-up">
          <div className="taxi-theme-header">
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFC107' }}>
              Showing {sortedBookings.length} matching ride log(s)
            </h2>
          </div>
          <div className="table-responsive" style={{ overflowX: 'auto' }}>
            <table className="table" style={{ width: '100%', minWidth: '1050px', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th className="taxi-theme-th">Booking ID</th>
                  <th className="taxi-theme-th">Customer Name</th>
                  <th className="taxi-theme-th">Taxi Number</th>
                  <th className="taxi-theme-th">Pickup Location</th>
                  <th className="taxi-theme-th">Drop Location</th>
                  <th className="taxi-theme-th">Pickup Date</th>
                  <th className="taxi-theme-th">Pickup Time</th>
                  <th className="taxi-theme-th">Drop Time</th>
                  <th className="taxi-theme-th">Fare</th>
                  <th className="taxi-theme-th">Booking Status</th>
                  <th className="taxi-theme-th" style={{ textAlign: 'center' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {sortedBookings.map((b, index) => {
                  const dropTimeIso = getDropTimeIso(b);
                  return (
                    <tr
                      key={b.id}
                      className="taxi-theme-tr row-slide-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <td>
                        <strong style={{ color: '#FFC107' }}>#{b.id}</strong>
                      </td>
                      <td>
                        <div className="customer-cell">
                          <div className="customer-avatar" style={{ background: 'linear-gradient(135deg, #FFC107, #d9a406)', color: '#212121' }}>
                            {(b.customerName || 'C')[0]?.toUpperCase()}
                          </div>
                          <span>{b.customerName || `Customer #${b.customerId}`}</span>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge--lg" style={{ background: '#212121', color: '#FFC107', border: '1px solid rgba(255, 193, 7, 0.3)', fontWeight: 'bold' }}>
                          🚕 {b.taxiNumber || '—'}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 500 }}>{getLocationName(b.pickupPoint)}</span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 500 }}>{getLocationName(b.dropPoint)}</span>
                      </td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {formatDate(b.pickupTime)}
                      </td>
                      <td style={{ whiteSpace: 'nowrap', color: '#FFC107', fontWeight: 600 }}>
                        {formatTime(b.pickupTime)}
                      </td>
                      <td style={{ whiteSpace: 'nowrap', color: '#4ecdc4', fontWeight: 600 }}>
                        {formatTime(dropTimeIso)}
                      </td>
                      <td>
                        <strong style={{ color: '#10b981', fontSize: '1rem' }}>
                          ₹{b.fare?.toFixed(2)}
                        </strong>
                      </td>
                      <td>
                        <span className={`badge ${STATUS_COLORS[b.bookingStatus]} ${getStatusAnimClass(b.bookingStatus)}`} style={{ fontWeight: 'bold' }}>
                          {b.bookingStatus}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                        {b.bookingStatus === 'CONFIRMED' ? (
                          <div className="action-btns" style={{ justifyContent: 'center' }}>
                            <button
                              className="btn btn--success btn--xs taxi-theme-btn-action"
                              onClick={() => handleComplete(b.id)}
                              style={{ fontWeight: 'bold' }}
                            >
                              ✅ Complete
                            </button>
                            <button
                              className="btn btn--danger btn--xs taxi-theme-btn-action"
                              onClick={() => handleCancel(b.id)}
                              style={{ fontWeight: 'bold' }}
                            >
                              ✕ Cancel
                            </button>
                          </div>
                        ) : (
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
