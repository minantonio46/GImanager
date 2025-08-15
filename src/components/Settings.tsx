import React from 'react';

function Settings() {
  return (
    <div className="settings">
      <h1>⚙️ 설정</h1>
      <div className="settings-content">
        <div className="settings-section">
          <h2>테마 설정</h2>
          <div className="theme-options">
            <button className="theme-button active">라이트 모드</button>
            <button className="theme-button">다크 모드</button>
          </div>
        </div>
        
        <div className="settings-section">
          <h2>데이터 관리</h2>
          <div className="data-actions">
            <button className="action-button">데이터 내보내기</button>
            <button className="action-button">데이터 가져오기</button>
            <button className="action-button danger">데이터 초기화</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
