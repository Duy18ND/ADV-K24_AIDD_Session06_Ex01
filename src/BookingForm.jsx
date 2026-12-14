import {useEffect, useRef, useState} from 'react';
import {formatDateVN} from './utils/date.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({preset = null}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() =>
    preset ? {...empty, roomId: preset.roomId || empty.roomId, date: preset.date || empty.date} : empty,
  );
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const dateInputRef = useRef(null);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) setRooms(data);
      })
      .catch(() => {
        setIsError(true);
        setMessage('Không thể tải danh sách phòng họp');
      });
  }, []);

  useEffect(() => {
    if (!preset) return;
    setForm((prev) => ({
      ...prev,
      roomId: preset.roomId || prev.roomId,
      date: preset.date || prev.date,
    }));
    setMessage('');
    setIsError(false);
  }, [preset]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    setIsError(false);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (response.ok) {
        setIsError(false);
        setMessage('Đã đặt phòng');
      } else {
        setIsError(true);
        setMessage(result.error || 'Thông tin chưa hợp lệ');
      }
    } catch {
      setIsError(true);
      setMessage('Không thể kết nối máy chủ');
    }
  };

  return (
    <form className="booking-form-card" onSubmit={submit}>
      <label className="form-field">
        <span className="form-label">Phòng</span>
        <select className="form-control" {...field('roomId')}>
          {rooms.map((room) => (
            <option key={room.id} value={String(room.id)}>
              {room.name}
            </option>
          ))}
        </select>
      </label>

      <label className="form-field">
        <span className="form-label">Nội dung</span>
        <input className="form-control" placeholder="Ví dụ: Họp nhóm tuần" {...field('title')} />
      </label>

      <label className="form-field">
        <span className="form-label">Ngày</span>
        <div
          className="form-control date-field-display"
          onClick={() => {
            if (dateInputRef.current && typeof dateInputRef.current.showPicker === 'function') {
              try {
                dateInputRef.current.showPicker();
              } catch {
                dateInputRef.current.focus();
              }
            }
          }}
        >
          <span>{formatDateVN(form.date)}</span>
          <span className="date-field-icon" aria-hidden="true">📅</span>
          <input
            ref={dateInputRef}
            className="date-picker-input"
            type="date"
            aria-label="Chọn ngày đặt phòng"
            {...field('date')}
          />
        </div>
      </label>

      <div className="form-row-two">
        <label className="form-field">
          <span className="form-label">Từ</span>
          <input className="form-control" type="time" {...field('startTime')} />
        </label>

        <label className="form-field">
          <span className="form-label">Đến</span>
          <input className="form-control" type="time" {...field('endTime')} />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Đặt phòng
        </button>
      </div>

      {message && (
        <p className={`feedback ${isError ? 'feedback-error' : 'feedback-success'}`} role={isError ? 'alert' : 'status'}>
          {message}
        </p>
      )}
    </form>
  );
}
