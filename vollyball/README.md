# 🏐 배구 스코어보드

심판용 컨트롤 패널과 송출용 디스플레이를 제공하는 실시간 배구 스코어보드 시스템입니다.

## ✨ 주요 기능

### 🎮 심판용 컨트롤 패널 (control.html)
- **실시간 점수 관리**: 빠른 득점/실수 버튼
- **세트 점수 관리**: 세트별 점수 추적
- **타임아웃 관리**: 각 팀별 타임아웃 사용 현황
- **코트체인지**: 세트 간 팀 위치 변경
- **대회 정보 설정**: 대회명, 팀명 설정 및 수정
- **실시간 동기화**: 송출용 페이지와 자동 동기화

### 📺 송출용 디스플레이 (index.html)
- **실시간 스코어 표시**: 현재 점수, 세트 점수
- **팀 정보 표시**: 팀명, 대회명
- **타임아웃 표시**: 사용된 타임아웃 시각적 표시
- **서브권 표시**: 현재 서브권 소유 팀 표시
- **읽기 전용**: 실수로 수정할 수 없는 안전한 디스플레이

## 🚀 사용 방법

### 1. 파일 다운로드
```bash
git clone https://github.com/yourusername/volleyball-scoreboard.git
cd volleyball-scoreboard
```

### 2. 웹 서버 실행
- **방법 1**: Live Server 확장 프로그램 사용 (VS Code)
- **방법 2**: Python 간단 서버
  ```bash
  python -m http.server 8000
  ```
- **방법 3**: Node.js http-server
  ```bash
  npx http-server
  ```

### 3. 브라우저에서 열기
- **컨트롤 패널**: `http://localhost:8000/control.html`
- **송출용 디스플레이**: `http://localhost:8000/index.html`

## 📁 파일 구조

```
volleyball-scoreboard/
├── control.html          # 심판용 컨트롤 패널
├── index.html            # 송출용 디스플레이
├── display.css           # 디스플레이 스타일
├── display.js            # 디스플레이 로직
└── README.md             # 프로젝트 설명서
```

## 🎯 주요 기능 상세

### 실시간 동기화
- LocalStorage를 통한 데이터 저장
- StorageEvent를 통한 실시간 동기화
- 여러 탭/창에서 동시 사용 가능

### 코트체인지 기능
- 세트 간 팀 위치 자동 변경
- 점수, 타임아웃, 서브권 동기화
- 시각적 코트체인지 효과

### 편집 기능
- 클릭으로 대회명/팀명 수정
- 모달 기반 안전한 편집
- Enter 키로 빠른 저장

### 반응형 디자인
- 다양한 화면 크기 지원
- 모바일 친화적 인터페이스
- 직관적인 사용자 경험

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 반응형 디자인, 애니메이션
- **JavaScript (ES6+)**: 실시간 동기화, DOM 조작
- **LocalStorage**: 데이터 영속성

## 📝 사용 시나리오

### 배구 경기 진행
1. **경기 시작 전**: 전체 초기화로 대회 정보 설정
2. **경기 진행 중**: 빠른 득점 버튼으로 점수 관리
3. **세트 종료 시**: 코트체인지로 팀 위치 변경
4. **송출**: 별도 화면에서 실시간 스코어 표시

### 실수 방지
- 읽기 전용 디스플레이
- 확인 모달
- 자동 저장 및 동기화

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해 주세요.

---

**개발자**: 오창근  
**버전**: 1.0.0  
**최종 업데이트**: 2024년 12월
