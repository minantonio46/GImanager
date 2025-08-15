import React from 'react';

function Characters() {
  return (
    <div className="characters">
      <h1>👤 캐릭터 관리</h1>
      <div className="characters-content">
        <div className="add-character-section">
          <h2>캐릭터 추가</h2>
          <button className="add-button">+ 새 캐릭터 추가</button>
        </div>
        
        <div className="character-list">
          <h2>보유 캐릭터</h2>
          <p>아직 추가된 캐릭터가 없습니다.</p>
        </div>
      </div>
    </div>
  );
}

export default Characters;
