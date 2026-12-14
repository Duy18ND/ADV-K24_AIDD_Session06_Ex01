import {useEffect, useRef, useState} from 'react';
import {formatDateVN} from './utils/date.js';

const DEFAULT_DATE = '2026-12-14';

export default function RoomsView({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_DATE);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const dateInputRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetch(`/api/rooms?date=${encodeURIComponent(selectedDate)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải danh sách phòng họp');
        return response.json();
      })
      .then((data) => {
        if (!cancelled) {
          setRooms(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Không thể tải danh sách phòng họp. Vui lòng thử lại.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  const handleOpenPicker = () => {
    if (dateInputRef.current && typeof dateInputRef.current.showPicker === 'function') {
      try {
        dateInputRef.current.showPicker();
      } catch {
        dateInputRef.current.focus();
      }
    }
  };

  return (
    <section aria-labelledby="rooms-heading">
      <h1 id="rooms-heading" className="page-title">
        Phòng họp
      </h1>

      <div className="toolbar">
        <div className="date-picker-pill" onClick={handleOpenPicker}>
          <span className="date-picker-text">Ngày: {formatDateVN(selectedDate)}</span>
          <input
            ref={dateInputRef}
            type="date"
            aria-label="Chọn ngày xem lịch phòng họp"
            className="date-picker-input"
            value={selectedDate}
            onChange={(event) => {
              if (event.target.value) setSelectedDate(event.target.value);
            }}
          />
        </div>
      </div>

      {error && (
        <p className="feedback feedback-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="empty-state">Đang tải danh sách phòng họp...</p>
      ) : (
        <div className="card-grid">
          {rooms.map((room) => {
            const bookings = Array.isArray(room.bookings) ? room.bookings : [];
            return (
              <article key={room.id} className="card room-card">
                <div className="card-body">
                  <h2 className="card-title">{room.name}</h2>
                  <p className="card-meta">Sức chứa: {room.capacity} người</p>
                  {bookings.length > 0 ? (
                    <div className="slot-list">
                      {bookings.map((slot) => (
                        <p key={slot.id} className="slot-item">
                          {slot.start_time}–{slot.end_time} đã đặt
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="slot-empty">Còn trống cả ngày</p>
                  )}
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(String(room.id), selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
