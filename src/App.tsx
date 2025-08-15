import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

// 페이지 컴포넌트들 import
import Dashboard from './components/Dashboard';
import Characters from './components/Characters';
import Materials from './components/Materials';
import Settings from './components/Settings';

// 네비게이션 컴포넌트
function Navigation() {
  const location = useLocation();
  
  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          원신 재화관리
        </Link>
        <div className="nav-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            📊 대시보드
          </Link>
          <Link to="/characters" className={location.pathname === '/characters' ? 'active' : ''}>
            👤 캐릭터
          </Link>
          <Link to="/materials" className={location.pathname === '/materials' ? 'active' : ''}>
            💎 재료 관리
          </Link>
          <Link to="/settings" className={location.pathname === '/settings' ? 'active' : ''}>
            ⚙️ 설정
          </Link>
        </div>
      </div>
    </nav>
  );
}

// 홈페이지 컴포넌트
function Home() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>원신 재화관리 사이트</h1>
        <p>캐릭터 육성과 재화 관리를 한 곳에서!</p>
      </header>
      
      <main className="App-main">
        <div className="menu-grid">
          <Link to="/" className="menu-item">
            <h2>📊 대시보드</h2>
            <p>전체 육성 상황과 목표를 한눈에</p>
          </Link>
          
          <Link to="/characters" className="menu-item">
            <h2>👤 캐릭터</h2>
            <p>캐릭터별 육성 정보 관리</p>
          </Link>
          
          <Link to="/materials" className="menu-item">
            <h2>💎 재료 관리</h2>
            <p>재화 보유량과 필요량 확인</p>
          </Link>
          
          <Link to="/settings" className="menu-item">
            <h2>⚙️ 설정</h2>
            <p>사이트 설정 및 데이터 관리</p>
          </Link>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
