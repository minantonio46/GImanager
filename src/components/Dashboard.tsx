import React from 'react';

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>📊 대시보드</h1>
      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>총 캐릭터</h3>
            <p className="stat-number">0</p>
          </div>
          <div className="stat-card">
            <h3>육성 중</h3>
            <p className="stat-number">0</p>
          </div>
          <div className="stat-card">
            <h3>완성된 캐릭터</h3>
            <p className="stat-number">0</p>
          </div>
        </div>
        
        <div className="recent-activity">
          <h2>최근 활동</h2>
          <p>아직 활동 내역이 없습니다.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
