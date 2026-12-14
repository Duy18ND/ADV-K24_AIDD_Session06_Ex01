import {useEffect, useState} from 'react';
import {formatDateVN} from './utils/date.js';

const CURRENT_USER = 'Nam';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [confirmBooking, setConfirmBooking] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`);
      if (!response.ok) throw new Error('Không thể tải danh sách lịch đặt phòng');
      const data = await response.json();
      setBookings(Array.isArray(data) ? data : []);
    } catch {
      setError('Không thể tải danh sách lịch của bạn. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    if (!confirmBooking) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !cancelling) {
        setConfirmBooking(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmBooking, cancelling]);

  const handleConfirmCancel = async () => {
    if (!confirmBooking || cancelling) return;
    setCancelling(true);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`/api/bookings/${confirmBooking.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Không thể hủy lịch đặt phòng');
      } else {
        setConfirmBooking(null);
        setNotice(`Đã hủy lịch "${confirmBooking.title}".`);
        await loadBookings();
      }
    } catch {
      setError('Không thể kết nối máy chủ để hủy lịch.');
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section aria-labelledby="my-bookings-heading">
      <h1 id="my-bookings-heading" className="page-title">
        Lịch của tôi
      </h1>

      {notice && (
        <p className="feedback feedback-success" role="status">
          {notice}
        </p>
      )}
      {error && (
        <p className="feedback feedback-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="empty-state">Đang tải lịch đặt phòng...</p>
      ) : bookings.length === 0 ? (
        <p className="empty-state">Bạn chưa có lịch đặt phòng nào.</p>
      ) : (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card booking-card">
                <div className="card-body">
                  <h2 className="card-title">{booking.title}</h2>
                  <p className="card-meta">{booking.room_name}</p>
                  <p className="card-meta">
                    {formatDateVN(booking.date)} · {booking.start_time}–{booking.end_time}
                  </p>
                  <div className="status-row">
                    <span className={`status-badge ${isCancelled ? 'status-cancelled' : 'status-booked'}`}>
                      {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                    </span>
                  </div>
                </div>

                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={() => {
                        setNotice('');
                        setError('');
                        setConfirmBooking(booking);
                      }}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmBooking && (
        <div
          className="modal-backdrop"
          onClick={() => {
            if (!cancelling) setConfirmBooking(null);
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-message">
              Bạn có chắc chắn muốn hủy lịch <strong>{confirmBooking.title}</strong> tại{' '}
              <strong>{confirmBooking.room_name}</strong> ({formatDateVN(confirmBooking.date)} ·{' '}
              {confirmBooking.start_time}–{confirmBooking.end_time}) không?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={cancelling}
                onClick={() => setConfirmBooking(null)}
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={cancelling}
                onClick={handleConfirmCancel}
              >
                {cancelling ? 'Đang hủy...' : 'Xác nhận'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
