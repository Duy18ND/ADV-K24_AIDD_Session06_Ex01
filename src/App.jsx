import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsView from './RoomsView.jsx';
import MyBookingsView from './MyBookingsView.jsx';

const TABS = [
  {id: 'booking', hash: '#booking', label: 'Đặt phòng'},
  {id: 'rooms', hash: '#rooms', label: 'Phòng họp'},
  {id: 'my-bookings', hash: '#my-bookings', label: 'Lịch của tôi'},
];

const getTabFromHash = () => {
  const hash = window.location.hash;
  const matched = TABS.find((tab) => tab.hash === hash);
  return matched ? matched.id : 'booking';
};

export default function App() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [bookingPreset, setBookingPreset] = useState(null);

  useEffect(() => {
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (tabId) => {
    setActiveTab(tabId);
    const target = TABS.find((tab) => tab.id === tabId);
    if (target && window.location.hash !== target.hash) {
      window.history.replaceState(null, '', target.hash);
    }
  };

  const handleBookRoom = (roomId, date) => {
    setBookingPreset((prev) => ({
      roomId,
      date,
      version: (prev ? prev.version : 0) + 1,
    }));
    navigate('booking');
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <a
            href="#booking"
            className="brand-title"
            onClick={(event) => {
              event.preventDefault();
              navigate('booking');
            }}
          >
            Đặt phòng họp
          </a>

          <nav className="nav-links" aria-label="Điều hướng chính">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`nav-link${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => navigate(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="page-container">
        {activeTab === 'booking' && (
          <section aria-labelledby="booking-heading">
            <h1 id="booking-heading" className="page-title">
              Đặt phòng
            </h1>
            <BookingForm preset={bookingPreset} />
          </section>
        )}
        {activeTab === 'rooms' && <RoomsView onBookRoom={handleBookRoom} />}
        {activeTab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}
