# 원신 재화관리 사이트

원신 게임의 캐릭터 육성과 재화 관리를 위한 웹 애플리케이션입니다.

## 🎮 기능

- **대시보드**: 전체 육성 상황과 목표를 한눈에 확인
- **캐릭터 관리**: 캐릭터별 육성 정보 관리
- **재료 관리**: 재화 보유량과 필요량 확인
- **설정**: 사이트 테마 및 데이터 관리

## 🚀 기술 스택

- **Frontend**: React + TypeScript
- **Routing**: React Router
- **Styling**: CSS3 (Grid, Flexbox)
- **Deployment**: GitHub Pages

## 📦 설치 및 실행

### 개발 환경에서 실행
```bash
# 의존성 설치
npm install

# 개발 서버 시작
npm start
```

### 프로덕션 빌드
```bash
# 빌드 생성
npm run build

# 정적 파일 서빙 (테스트용)
npx serve -s build
```

## 🌐 배포

이 프로젝트는 GitHub Pages를 통해 배포됩니다.

### 배포 방법
1. GitHub에 저장소 생성
2. `package.json`의 `homepage` 필드를 저장소 URL로 수정
3. 다음 명령어로 배포:
```bash
npm run deploy
```

## 📁 프로젝트 구조

```
src/
├── components/          # 페이지 컴포넌트
│   ├── Dashboard.tsx   # 대시보드
│   ├── Characters.tsx  # 캐릭터 관리
│   ├── Materials.tsx   # 재료 관리
│   └── Settings.tsx    # 설정
├── App.tsx             # 메인 앱 컴포넌트
├── App.css             # 스타일
└── index.tsx           # 진입점
```

## 🎨 디자인

- 반응형 디자인 (모바일/데스크톱 지원)
- 다크 테마 기반
- 원신 게임 스타일의 UI

## 📝 라이선스

MIT License

## 🤝 기여

이슈나 풀 리퀘스트를 통해 기여해주세요!
