import React from 'react';

function Materials() {
  return (
    <div className="materials">
      <h1>💎 재료 관리</h1>
      <div className="materials-content">
        <div className="materials-overview">
          <h2>재화 현황</h2>
          <div className="materials-grid">
            <div className="material-category">
              <h3>보석</h3>
              <p>총 28종</p>
            </div>
            <div className="material-category">
              <h3>주간보스 부산물</h3>
              <p>보스별 3종</p>
            </div>
            <div className="material-category">
              <h3>일반 몹 부산물</h3>
              <p>몹별 3단계</p>
            </div>
            <div className="material-category">
              <h3>모라</h3>
              <p>기본 재화</p>
            </div>
          </div>
        </div>
        
        <div className="materials-input">
          <h2>보유량 입력</h2>
          <p>곧 재화 입력 기능이 추가됩니다.</p>
        </div>
      </div>
    </div>
  );
}

export default Materials;
