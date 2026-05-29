// src/components/SpiritualMate.jsx
import React, { useState, useEffect, useRef } from 'react';
import { STAGES, CHARACTER_INFO, STICKERS, WALLPAPERS, ESCAPE_QUESTIONS, BALANCE_TOPICS } from '../data/gameData';

export default function SpiritualMate() {
  // --- 게임 기본 상태 관리 ---
  const [screen, setScreen] = useState(1); // 1: 선택창, 2: 메인 인게임
  const [selectedChar, setSelectedChar] = useState(null);
  const [mateName, setMateName] = useState('');
  const [exp, setExp] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [wallpaper, setWallpaper] = useState('default');
  const [decorations, setDecorations] = useState([]);
  
  // --- 모달 및 컨텐츠 상태 관리 ---
  const [showEvoModal, setShowEvoModal] = useState(false);
  const [showPlayModal, setShowPlayModal] = useState(false);
  const [showBalanceModal, setShowBalanceModal] = useState(false);
  const [balanceIdx, setBalanceIdx] = useState(0);
  const [votedTopics, setVotedTopics] = useState({}); // { topicId: 'A' or 'B' }
  const [comments, setComments] = useState({});
  const [commentInput, setCommentInput] = useState('');

  const stageCardRef = useRef(null);

  // 경험치 변경에 따른 단계(Stage) 자동 계산
  useEffect(() => {
    for (let i = STAGES.length - 1; i >= 0; i--) {
      if (exp >= STAGES[i].min) {
        if (i > stageIdx && exp > 0) {
          setStageIdx(i);
          setShowEvoModal(true); // 레벨업 모달 팝업
        } else {
          setStageIdx(i);
        }
        break;
      }
    }
  }, [exp]);

  // 시작하기 버튼 리액트 핸들러
  const handleStartGame = () => {
    if (!selectedChar) return alert('메이트 캐릭터를 선택해 주세요! 🐥');
    if (!mateName.trim()) return alert('이름을 입력해 주세요! ✏️');
    setScreen(2);
  };

  // 경험치 획득 통합 함수
  const gainEXP = (amount, message) => {
    setExp(prev => prev + amount);
    alert(`${message} (+${amount} EXP 완료!)`);
  };

  // 밸런스 게임 투표
  const handleVoteBalance = (choice) => {
    const currentTopic = BALANCE_TOPICS[balanceIdx];
    if (votedTopics[currentTopic.id]) return;

    setVotedTopics(prev => ({ ...prev, [currentTopic.id]: choice }));
    gainEXP(10, '⚖️ 밸런스 게임 투표 참여');
  };

  // 익명 댓글 등록
  const handleAddComment = () => {
    if (!commentInput.trim()) return;
    const currentTopic = BALANCE_TOPICS[balanceIdx];
    const newComment = { nick: "익명의 순원 메이트", text: commentInput };
    
    setComments(prev => ({
      ...prev,
      [currentTopic.id]: [...(prev[currentTopic.id] || []), newComment]
    }));
    setCommentInput('');
    gainEXP(5, '💬 익명 소통방 의견 교제 완료');
  };

  // 스티커 가구 배치하기
  const addDecoration = (emoji) => {
    const newItem = {
      id: Date.now(),
      emoji,
      x: 40,
      y: 40
    };
    setDecorations(prev => [...prev, newItem]);
  };

  // 스티커 드래그 로직 (간소화)
  const handleStickerDrag = (id, e) => {
    if (!stageCardRef.current) return;
    const rect = stageCardRef.current.getBoundingClientRect();
    
    // 마우스 혹은 터치 좌표 추출
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const xPercent = ((clientX - rect.left) / rect.width) * 100;
    const yPercent = ((clientY - rect.top) / rect.height) * 100;

    setDecorations(prev => prev.map(item => {
      if (item.id === id) {
        return { 
          ...item, 
          x: Math.max(0, Math.min(85, xPercent)), 
          y: Math.max(0, Math.min(80, yPercent)) 
        };
      }
      return item;
    }));
  };

  // 스티커 더블클릭 제거
  const removeDecoration = (id) => {
    setDecorations(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div style={{ maxWidth: '420px', margin: '0 auto', fontFamily: 'sans-serif', padding: '16px' }}>
      
      {/* SCREEN 1: 캐릭터 메이트 선택 스크린 */}
      {screen === 1 && (
        <div style={{ background: '#fff', borderRadius: '24px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '8px' }}>🌿 영적 성장 메이트 선택</h2>
          <p style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>지하철, 캠퍼스 어디서든 자라나는 나만의 동역자</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {Object.keys(CHARACTER_INFO).map(key => {
              const char = CHARACTER_INFO[key];
              return (
                <div 
                  key={key} 
                  onClick={() => setSelectedChar(key)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', borderRadius: '20px', cursor: 'pointer',
                    border: selectedChar === key ? '3px solid #7c3aed' : '3px solid #e2e8f0',
                    background: char.color, transition: 'all 0.2s'
                  }}
                >
                  <span style={{ fontSize: '32px' }}>{key === 'ko' ? '🐥' : key === 'muni' ? '🦊' : '🐻'}</span>
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{char.name} ({char.type})</div>
                    <div style={{ fontSize: '12px', color: '#475569', whiteSpace: 'pre-line' }}>{char.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '20px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#475569', display: 'block', marginBottom: '6px' }}>✏️ 메이트 이름 짓기</label>
            <input 
              type="text" 
              value={mateName}
              onChange={(e) => setMateName(e.target.value)}
              placeholder="이름을 입력해 주세요"
              style={{ width: '100%', padding: '12px', border: '2px solid #e2e8f0', borderRadius: '12px', fontSize: '16px' }}
            />
          </div>

          <button 
            onClick={handleStartGame}
            style={{ width: '100%', padding: '16px', marginTop: '20px', background: 'linear-gradient(135deg, #7dd3fc, #a78bfa)', border: 'none', borderRadius: '16px', color: '#fff', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            🌱 영적 메이트와 동행 시작
          </button>
        </div>
      )}

      {/* SCREEN 2: 인게임 메인 화면 */}
      {screen === 2 && (
        <div>
          {/* 상단 네비게이션 헤더 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <button onClick={() => setScreen(1)} style={{ padding: '6px 12px', borderRadius: '99px', border: 'none', background: '#fff', cursor: 'pointer' }}>◀ 뒤로</button>
            <span style={{ fontWeight: 'bold' }}>🌿 {mateName}와(과)의 동행</span>
            <button onClick={() => { setExp(0); setScreen(1); setDecorations([]); }} style={{ padding: '6px 12px', borderRadius: '99px', border: 'none', background: '#fff', color: '#ef4444', cursor: 'pointer' }}>🔄 리셋</button>
          </div>

          {/* 메인 캐릭터 룸 스테이지 */}
          <div 
            ref={stageCardRef}
            style={{ 
              background: WALLPAPERS[wallpaper], borderRadius: '28px', padding: '24px', minHeight: '260px', 
              position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              boxShadow: '0 8px 30px rgba(0,0,0,0.08)', overflow: 'hidden'
            }}
          >
            {/* 커스텀 스티커 데코 렌더링 레이어 */}
            {decorations.map(item => (
              <div
                key={item.id}
                draggable
                onDrag={(e) => handleStickerDrag(item.id, e)}
                onDragEnd={(e) => handleStickerDrag(item.id, e)}
                onTouchMove={(e) => handleStickerDrag(item.id, e)}
                onDoubleClick={() => removeDecoration(item.id)}
                style={{ 
                  position: 'absolute', left: `${item.x}%`, top: `${item.y}%`, 
                  fontSize: '28px', cursor: 'grab', zIndex: 10, userSelect: 'none' 
                }}
              >
                {item.emoji}
              </div>
            ))}

            {/* 메인 성장형 캐릭터 표시 (경험치 단계에 맞춰 크기가 성장하는 로직 추가) */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: 1 }}>
              <div style={{ 
                fontSize: '72px', 
                transform: `scale(${1 + stageIdx * 0.12})`, 
                transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                animation: 'float 3s ease-in-out infinite'
              }}>
                {selectedChar === 'ko' ? '🐥' : selectedChar === 'muni' ? '🦊' : '🐻'}
              </div>
              <div style={{ textAlign: 'center', marginTop: '12px' }}>
                <div style={{ fontWeight: 'bold', fontSize: '20px' }}>{mateName}</div>
                <div style={{ background: '#fff', padding: '4px 12px', borderRadius: '99px', fontSize: '12px', marginTop: '4px', display: 'inline-block', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                  {STAGES[stageIdx].emoji} {STAGES[stageIdx].name} 단계
                </div>
              </div>
            </div>

            {/* 우측 세로형 EXP 프로그레스 바 바인딩 */}
            <div style={{ width: '20px', height: '160px', background: '#f1f5f9', borderRadius: '99px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden', border: '2px solid #e2e8f0' }}>
              <div style={{ 
                height: `${Math.min(100, (exp / (STAGES[stageIdx].max || 100)) * 100)}%`, 
                background: 'linear-gradient(to top, #7c3aed, #a78bfa)', 
                transition: 'height 0.4s ease' 
              }} />
            </div>
          </div>

          {/* 일일 행동 미션 카드 */}
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>💪 오늘 나의 영적 제자훈련 인증</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              <button onClick={() => gainEXP(15, '🏃 건강한 몸과 셋로그')} style={{ background: '#fff', border: 'none', padding: '12px 4px', borderRadius: '16px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '20px' }}>🏃</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold', marginTop: '4px' }}>운동인증<br/>+15</div>
              </button>
              <button onClick={() => gainEXP(20, '📖 생명의 양식 말씀 Q.T')} style={{ background: '#fff', border: 'none', padding: '12px 4px', borderRadius: '16px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '20px' }}>📖</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold', marginTop: '4px' }}>말씀큐티<br/>+20</div>
              </button>
              <button onClick={() => gainEXP(30, '🤝 사랑과 은혜의 지체 순모임')} style={{ background: '#fff', border: 'none', padding: '12px 4px', borderRadius: '16px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '20px' }}>🤝</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold', marginTop: '4px' }}>순모임<br/>+30</div>
              </button>
            </div>
          </div>

          {/* 하단 놀이마당 소통방 메뉴 버튼 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '16px' }}>
            <button onClick={() => setShowBalanceModal(true)} style={{ background: '#fff', border: 'none', padding: '16px', borderRadius: '20px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: '24px' }}>⚖️</span>
              <div style={{ fontWeight: 'bold', fontSize: '13px', marginTop: '4px' }}>크리스천 밸런스</div>
            </button>
            <button onClick={() => setShowPlayModal(true)} style={{ background: '#fff', border: 'none', padding: '16px', borderRadius: '20px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: '24px' }}>🎨</span>
              <div style={{ fontWeight: 'bold', fontSize: '13px', marginTop: '4px' }}>방 꾸미기 소품</div>
            </button>
          </div>
        </div>
      )}

      {/* MODAL 1: 레벨업 및 캐릭터 성장 진화 축하 팝업 */}
      {showEvoModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyCenter: 'center', zIndex: 100, padding: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '24px', padding: '32px 24px', width: '100%', maxWidth: '320px', textAlign: 'center' }}>
            <div style={{ fontSize: '56px' }}>{STAGES[stageIdx].emoji}</div>
            <h3 style={{ marginTop: '12px', fontSize: '22px' }}>{STAGES[stageIdx].name}(으)로 자라났어요!</h3>
            <p style={{ color: '#64748b', fontSize: '14px', marginTop: '8px' }}>{STAGES[stageIdx].desc}</p>
            <button onClick={() => setShowEvoModal(false)} style={{ width: '100%', padding: '12px', background: '#7c3aed', color: '#fff', border: 'none', borderRadius: '12px', marginTop: '20px', fontWeight: 'bold', cursor: 'pointer' }}>은혜로 채우기 🙏</button>
          </div>
        </div>
      )}

      {/* MODAL 2: 방 꾸미기 소품 상점 모달 팝업 */}
      {showPlayModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '24px', padding: '20px', width: '100%', maxWidth: '340px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ fontWeight: 'bold' }}>🎨 메이트 에셋 배치소</span>
              <button onClick={() => setShowPlayModal(false)} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
              {STICKERS.map((s, idx) => (
                <button 
                  key={idx} 
                  disabled={stageIdx < s.unlockStage}
                  onClick={() => { addDecoration(s.emoji); setShowPlayModal(false); }}
                  style={{ fontSize: '24px', padding: '8px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', cursor: stageIdx >= s.unlockStage ? 'pointer' : 'not-allowed', opacity: stageIdx >= s.unlockStage ? 1 : 0.3 }}
                >
                  {s.emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: 크리스천 청년 밸런스 소통 피드 모달 */}
      {showBalanceModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '16px' }}>
          <div style={{ background: '#f8fafc', borderRadius: '24px', width: '100%', maxWidth: '360px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '16px', background: '#fff', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 'bold' }}>⚖️ 청년 고민 밸런스 토크</span>
              <button onClick={() => setShowBalanceModal(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>✕</button>
            </div>
            
            <div style={{ pading: '16px', overflowY: 'auto', flex: 1, padding: '16px' }}>
              <h4 style={{ textAlign: 'center', fontSize: '16px', margin: '12px 0' }}>{BALANCE_TOPICS[balanceIdx].question}</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button 
                  onClick={() => handleVoteBalance('A')}
                  style={{ padding: '14px', borderRadius: '12px', border: '2px solid #bae6fd', textAlign: 'left', background: votedTopics[BALANCE_TOPICS[balanceIdx].id] === 'A' ? '#bae6fd' : '#fff', cursor: 'pointer' }}
                >
                  🅰️ {BALANCE_TOPICS[balanceIdx].optA}
                </button>
                <button 
                  onClick={() => handleVoteBalance('B')}
                  style={{ padding: '14px', borderRadius: '12px', border: '2px solid #fecdd3', textAlign: 'left', background: votedTopics[BALANCE_TOPICS[balanceIdx].id] === 'B' ? '#fecdd3' : '#fff', cursor: 'pointer' }}
                >
                  🅱️ {BALANCE_TOPICS[balanceIdx].optB}
                </button>
              </div>

              {/* 실시간 댓글 교제 창 피드 */}
              <div style={{ marginTop: '20px' }}>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b' }}>💬 지체들의 실시간 익명 나눔</span>
                <div style={{ background: '#fff', borderRadius: '12px', padding: '8px', marginTop: '6px', minHeight: '100px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {(comments[BALANCE_TOPICS[balanceIdx].id] || BALANCE_TOPICS[balanceIdx].defaultComments).map((c, i) => (
                    <div key={i} style={{ fontSize: '12px', borderBottom: '1px solid #f1f5f9', paddingBottom: '4px' }}>
                      <span style={{ fontWeight: 'bold', color: '#7c3aed' }}>{c.nick} : </span>{c.text}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
                  <input 
                    type="text" 
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="묵상 나눔이나 고민 조언 쓰기..."
                    style={{ flex: 1, padding: '8px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <button onClick={handleAddComment} style={{ background: '#7c3aed', color: '#fff', border: 'none', borderRadius: '8px', padding: '0 12px', fontSize: '12px', cursor: 'pointer' }}>나눔</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}