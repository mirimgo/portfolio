# 나를 소개하는 반응형 포트폴리오 웹사이트

HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트입니다. 외부 라이브러리 없이, "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 데 집중했습니다.

## 배포 주소

https://mirimgo.github.io/portfolio/

## 사용 기술

- HTML5 (시맨틱 태그, label과 input 연결, alt 속성)
- CSS3 (변수, 다크 모드 변수, Flexbox, Grid, 미디어 쿼리, transition)
- JavaScript (ES6+, DOM 조작, 이벤트 처리, IntersectionObserver, fetch, async/await, localStorage)
- GitHub API, GitHub Pages

## 주요 기능

- 반응형 레이아웃 (모바일 퍼스트, 768px / 1024px 기준)
- 햄버거 메뉴, 부드러운 스크롤, 맨 위로 가기 버튼, 스크롤 시 헤더 배경 변경
- 다크 모드 (설정이 localStorage에 저장되어 새로고침 후에도 유지)
- 스크롤 애니메이션
- 문의 폼 유효성 검사 (필수값, 이메일 형식, 에러 문구, 성공 문구)
- GitHub API로 내 저장소를 카드로 표시 (로딩, 성공, 에러 + 다시 시도, 빈 상태)

## 기준값

- 맨 위로 가기 버튼: 스크롤 300px 이상에서 표시
- 헤더 배경 변경: 스크롤 60px 이상
- 스크롤 애니메이션 threshold: 0.2
- 반응형 브레이크포인트: 768px(태블릿), 1024px(데스크톱)

## 폴더 구조

- index.html: 메인 페이지
- css/style.css: 스타일
- js/main.js: 동작(JavaScript)
- images/: 이미지 파일
- README.md: 프로젝트 설명

## 스크린샷

### 데스크톱

![데스크톱 화면](images/screenshot-desktop.png)

### 모바일

![모바일 화면](images/screenshot-mobile.png)

### 다크 모드

![다크 모드 화면](images/screenshot-dark.png)
