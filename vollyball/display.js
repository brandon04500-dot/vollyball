// 스코어보드 데이터 관리
let scoreData = {
    tournamentName: "대회 이름",
    teamA: {
        name: "Home",
        points: 0,
        timeouts: [false, false]
    },
    teamB: {
        name: "Away", 
        points: 0,
        timeouts: [false, false]
    },
    setScore: [0, 0],
    servingTeam: null, // 'A', 'B' 또는 null (서브권 없음)
    courtSwapped: false // 코트 체인지 상태
};

// 이전 상태 추적 (애니메이션 제어용)
let previousServingTeam = null;
let previousCourtSwapped = false;

// DOM 요소들
const elements = {
    tournamentName: document.getElementById('tournament-name-display'),
    teamAName: document.getElementById('teamA-name-display'),
    teamBName: document.getElementById('teamB-name-display'),
    teamAPoints: document.getElementById('teamA-point-display'),
    teamBPoints: document.getElementById('teamB-point-display'),
    setScore: document.getElementById('set-score-display'),
    teamATimeouts: [
        document.getElementById('display-teamA-timeout-1'),
        document.getElementById('display-teamA-timeout-2')
    ],
    teamBTimeouts: [
        document.getElementById('display-teamB-timeout-1'),
        document.getElementById('display-teamB-timeout-2')
    ],
    serveIndicatorA: document.getElementById('serve-indicator-a'),
    serveIndicatorB: document.getElementById('serve-indicator-b')
};

// 초기화
function init() {
    updateDisplay();
    setupEventListeners();
    loadFromStorage();
}

// 이벤트 리스너 설정
function setupEventListeners() {
    // LocalStorage에서 데이터 로드
    window.addEventListener('storage', handleStorageChange);
}


// 디스플레이 업데이트
function updateDisplay() {
    elements.tournamentName.textContent = scoreData.tournamentName;
    
    // courtSwapped가 undefined인 경우 기본값 false로 설정
    if (scoreData.courtSwapped === undefined) {
        scoreData.courtSwapped = false;
    }
    
    // 코트 체인지 상태에 따라 팀 위치 결정
    const leftTeam = scoreData.courtSwapped ? scoreData.teamB : scoreData.teamA;
    const rightTeam = scoreData.courtSwapped ? scoreData.teamA : scoreData.teamB;
    const leftPoints = scoreData.courtSwapped ? scoreData.teamB.points : scoreData.teamA.points;
    const rightPoints = scoreData.courtSwapped ? scoreData.teamA.points : scoreData.teamB.points;
    const leftTimeouts = scoreData.courtSwapped ? scoreData.teamB.timeouts : scoreData.teamA.timeouts;
    const rightTimeouts = scoreData.courtSwapped ? scoreData.teamA.timeouts : scoreData.teamB.timeouts;
    
    elements.teamAName.textContent = leftTeam.name;
    elements.teamBName.textContent = rightTeam.name;
    elements.teamAPoints.textContent = leftPoints;
    elements.teamBPoints.textContent = rightPoints;
    elements.setScore.textContent = `${scoreData.setScore[0]} - ${scoreData.setScore[1]}`;
    
    // 타임아웃 표시 업데이트 (코트 체인지 상태 반영)
    // 왼쪽 팀(팀 A 위치)과 오른쪽 팀(팀 B 위치)의 타임아웃 표시
    updateTimeoutDisplayWithData('A', leftTimeouts);
    updateTimeoutDisplayWithData('B', rightTimeouts);
    
    // 서브 인디케이터 업데이트 (코트 체인지 상태 반영)
    updateServeIndicator();
    
    // 코트체인지 시 전체 화면에 시각적 효과
    if (previousCourtSwapped !== scoreData.courtSwapped) {
        showCourtChangeEffect();
    }
}

// 타임아웃 표시 업데이트
function updateTimeoutDisplay(team) {
    const timeouts = team === 'A' ? scoreData.teamA.timeouts : scoreData.teamB.timeouts;
    const timeoutElements = team === 'A' ? elements.teamATimeouts : elements.teamBTimeouts;
    
    timeouts.forEach((used, index) => {
        if (used) {
            timeoutElements[index].classList.add('used');
        } else {
            timeoutElements[index].classList.remove('used');
        }
    });
}

// 타임아웃 표시 업데이트 (데이터 직접 전달)
function updateTimeoutDisplayWithData(team, timeouts) {
    // team은 화면상의 위치 (A=왼쪽, B=오른쪽)
    // timeouts는 이미 코트체인지 상태를 반영한 데이터
    const timeoutElements = team === 'A' ? elements.teamATimeouts : elements.teamBTimeouts;
    
    timeouts.forEach((used, index) => {
        if (used) {
            timeoutElements[index].classList.add('used');
            timeoutElements[index].textContent = index + 1; // 타임아웃 번호 표시
        } else {
            timeoutElements[index].classList.remove('used');
            timeoutElements[index].textContent = ''; // 빈 텍스트
        }
    });
}

// 서브 인디케이터 업데이트
function updateServeIndicator() {
    // 먼저 모든 서브 인디케이터 비활성화
    elements.serveIndicatorA.classList.remove('active');
    elements.serveIndicatorB.classList.remove('active');
    
    // 서브권이 있을 때만 인디케이터 표시
    if (scoreData.servingTeam) {
        // 코트체인지나 서브권 변경이 있었는지 확인
        const courtChanged = previousCourtSwapped !== scoreData.courtSwapped;
        const serveChanged = previousServingTeam !== scoreData.servingTeam;
        const shouldAnimate = courtChanged || serveChanged;
        
        // 코트 체인지 상태에 따라 서브 인디케이터 위치 결정
        if (scoreData.courtSwapped) {
            // 코트가 체인지된 경우: A팀이 서브하면 오른쪽, B팀이 서브하면 왼쪽
            if (scoreData.servingTeam === 'A') {
                elements.serveIndicatorB.classList.add('active');
                // 코트체인지나 서브권 변경 시에만 애니메이션
                if (shouldAnimate) {
                    animateServeIndicator(elements.serveIndicatorB);
                }
            } else {
                elements.serveIndicatorA.classList.add('active');
                // 코트체인지나 서브권 변경 시에만 애니메이션
                if (shouldAnimate) {
                    animateServeIndicator(elements.serveIndicatorA);
                }
            }
        } else {
            // 코트가 원래 상태인 경우: A팀이 서브하면 왼쪽, B팀이 서브하면 오른쪽
            if (scoreData.servingTeam === 'A') {
                elements.serveIndicatorA.classList.add('active');
                // 코트체인지나 서브권 변경 시에만 애니메이션
                if (shouldAnimate) {
                    animateServeIndicator(elements.serveIndicatorA);
                }
            } else {
                elements.serveIndicatorB.classList.add('active');
                // 코트체인지나 서브권 변경 시에만 애니메이션
                if (shouldAnimate) {
                    animateServeIndicator(elements.serveIndicatorB);
                }
            }
        }
        
        // 현재 상태를 이전 상태로 저장
        previousServingTeam = scoreData.servingTeam;
        previousCourtSwapped = scoreData.courtSwapped;
    }
}

// 서브 인디케이터 애니메이션
function animateServeIndicator(element) {
    if (element) {
        // 애니메이션 초기화
        element.style.transition = 'all 0.3s ease-in-out';
        
        // 강조 효과
        element.style.transform = 'scale(1.5)';
        element.style.boxShadow = '0 0 25px rgba(255, 107, 107, 1)';
        element.style.backgroundColor = '#ff6b6b';
        element.style.borderColor = '#ff4757';
        
        // 원래 상태로 복원
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.boxShadow = '';
            element.style.backgroundColor = '';
            element.style.borderColor = '';
        }, 800);
        
        // 트랜지션 제거
        setTimeout(() => {
            element.style.transition = '';
        }, 1100);
    }
}

// 코트체인지 시각적 효과
function showCourtChangeEffect() {
    // 전체 화면에 코트체인지 효과 표시
    const effectDiv = document.createElement('div');
    effectDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 107, 107, 0.1);
        z-index: 1000;
        pointer-events: none;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 48px;
        font-weight: bold;
        color: #ff6b6b;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        animation: courtChangePulse 1.5s ease-in-out;
    `;
    
    effectDiv.textContent = 'COURT CHANGE';
    document.body.appendChild(effectDiv);
    
    // CSS 애니메이션 추가
    const style = document.createElement('style');
    style.textContent = `
        @keyframes courtChangePulse {
            0% { opacity: 0; transform: scale(0.5); }
            50% { opacity: 1; transform: scale(1.1); }
            100% { opacity: 0; transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
    
    // 1.5초 후 효과 제거
    setTimeout(() => {
        if (effectDiv.parentNode) {
            effectDiv.parentNode.removeChild(effectDiv);
        }
        if (style.parentNode) {
            style.parentNode.removeChild(style);
        }
    }, 1500);
}

// 점수 업데이트 애니메이션
function animateScoreUpdate(element) {
    element.classList.add('updated');
    setTimeout(() => {
        element.classList.remove('updated');
    }, 500);
}



// LocalStorage에서 로드
function loadFromStorage() {
    const saved = localStorage.getItem('volleyballScoreData');
    if (saved) {
        try {
            scoreData = { ...scoreData, ...JSON.parse(saved) };
            // 이전 상태 초기화
            previousServingTeam = scoreData.servingTeam;
            previousCourtSwapped = scoreData.courtSwapped;
            updateDisplay();
        } catch (e) {
            console.error('저장된 데이터를 불러오는데 실패했습니다:', e);
        }
    }
}

// Storage 변경 이벤트 처리 (다른 탭에서 변경된 경우)
function handleStorageChange(event) {
    if (event.key === 'volleyballScoreData' && event.newValue) {
        try {
            const newData = JSON.parse(event.newValue);
            scoreData = { ...scoreData, ...newData };
            // 이전 상태 업데이트
            previousServingTeam = scoreData.servingTeam;
            previousCourtSwapped = scoreData.courtSwapped;
            updateDisplay();
            console.log('스코어보드 데이터가 업데이트되었습니다:', newData);
        } catch (e) {
            console.error('저장된 데이터를 불러오는데 실패했습니다:', e);
        }
    }
}


// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', init);
