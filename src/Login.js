// src/Login.js
import logo from './images/logo.png';

export default function Login({ onClose, onSuccess }) {
  function handleSubmit(e) {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    if (!email || !password) {
      alert('이메일과 비밀번호를 입력해 주세요.');
      return;
    }

    // 여기서 실제 로그인 API 호출을 하면 됩니다.
    // 지금은 데모로 성공 처리
    alert('로그인 성공!');
    onSuccess && onSuccess({ email });
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '420px', background: '#fff', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <img src={logo} alt="Logo" style={{ height: '40px' }} />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>StayNest</h1>
        </div>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: '0 0 0.5rem' }}>로그인</h2>
        <p style={{ color: '#6b7280', marginTop: 0, marginBottom: '1.25rem' }}>계정에 접속해 예약과 호스트 관리 기능을 이용하세요.</p>

        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.25rem' }}>이메일</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '8px', marginBottom: '0.9rem', fontSize: '1rem' }}
          />

          <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.25rem' }}>비밀번호</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '8px', marginBottom: '0.9rem', fontSize: '1rem' }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
              <input type="checkbox" name="remember" />
              로그인 상태 유지
            </label>
            <button type="button" onClick={() => alert('비밀번호 찾기 기능은 나중에 연결하세요.')} style={{ background: 'none', border: 'none', color: '#1d4ed8', cursor: 'pointer' }}>
              비밀번호 찾기
            </button>
          </div>

          <button
            type="submit"
            style={{ width: '100%', padding: '0.8rem', backgroundColor: '#1d4ed8', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 600, cursor: 'pointer' }}
          >
            로그인
          </button>

          <button
            type="button"
            onClick={onClose}
            style={{ width: '100%', marginTop: '0.75rem', padding: '0.8rem', backgroundColor: '#f3f4f6', color: '#111827', border: '1px solid #e5e7eb', borderRadius: '10px', cursor: 'pointer' }}
          >
            돌아가기
          </button>
        </form>
      </div>
    </div>
  );
}
