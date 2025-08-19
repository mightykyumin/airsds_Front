import { useState } from 'react';
import logo from './images/logo.png';
import './App.css';
import Login from './Login';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  const guesthouses = [
    {
      id: 1,
      name: 'Ocean View House',
      location: 'Busan, South Korea',
      price: 80,
      image:
        'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTiOCHeLB70zg1VmLNBbbwSzAjCqR1ybl7BoXXW3zmqk1PBFFh1ipJrd93qvfGS0l8nlqfahlI_SX62gRtSoMeZQqnEgHFdnNFdCUjvpg',
    },
    {
      id: 2,
      name: 'Mountain Retreat',
      location: 'Jeju Island, South Korea',
      price: 95,
      image:
        'https://lh3.googleusercontent.com/gps-cs-s/AC9h4npMaeMquGqGKyUZlYhDyEkFEq2JBQhJBMuAN3RjkxM4O_P3yZvBtHF6X22RVmvHb_JHG1-x9mvjryF_y2Sh4kkEeS9OseDM-aLDs-42VVxa5NaZEs6iKorAWDFaI9q4sqyJy1k8wg=w675-h390-n-k-no',
    },
    {
      id: 3,
      name: 'City Center Loft',
      location: 'Seoul, South Korea',
      price: 70,
      image:
        'https://i.namu.wiki/i/vzQIsovYmymvt84FWS9hhAS3Qva_O31fczg3ErMrSQrSgnJ9h3oQDf3kVo5M6aD1Q05-etvQRlqc3dnurUczXw.webp',
    },
  ];

  if (showLogin) {
    return (
      <Login
        onClose={() => setShowLogin(false)}
        onSuccess={(u) => {
          setUser(u);
          setShowLogin(false);
        }}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', padding: '2rem' }}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <img src={logo} alt="StayNest Logo" style={{ height: '80px' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}></span>
        </div>

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.95rem', color: '#374151' }}>{user.email}</span>
            <button
              onClick={() => setUser(null)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowLogin(true)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#1d4ed8',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
            }}
          >
            Login
          </button>
        )}
      </header>

      <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '2.25rem', fontWeight: '600', marginBottom: '1rem' }}>Find Your Perfect Stay</h2>
        <p style={{ color: '#6b7280', fontSize: '1.125rem', maxWidth: '40rem', margin: '0 auto 2rem' }}>
          Discover comfortable, affordable, and stylish guesthouses from around the world.
        </p>

        {/* 검색 + 날짜 선택 */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search by location..."
            style={{
              width: '250px',
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
              fontSize: '1rem',
            }}
          />
          <input
            type="date"
            style={{
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
              fontSize: '1rem',
            }}
          />
          <input
            type="date"
            style={{
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
              fontSize: '1rem',
            }}
          />
          <button
            style={{
              padding: '0.75rem 1.25rem',
              backgroundColor: '#1d4ed8',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
            }}
          >
            Search
          </button>
        </div>
      </section>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {guesthouses.map((house) => (
          <div
            key={house.id}
            style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              overflow: 'hidden',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
            }}
          >
            <div style={{ padding: '1rem' }}>
              <img
                src={house.image}
                alt={house.name}
                style={{
                  width: '100%',
                  height: '12rem',
                  objectFit: 'cover',
                  borderRadius: '0.5rem',
                  marginBottom: '1rem',
                }}
              />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.25rem' }}>{house.name}</h3>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>{house.location}</p>
              <p style={{ fontSize: '0.875rem' }}>From ${house.price} per night</p>
              <button
                style={{
                  marginTop: '1rem',
                  width: '100%',
                  padding: '0.5rem',
                  backgroundColor: '#1d4ed8',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
