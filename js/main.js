// ========== 이벤트 연결 방식 (왜 addEventListener를 썼나요?) ==========
// - HTML에 onclick="..."을 쓰면 구조(HTML)와 동작(JS)이 한 파일에 섞여요.
//   addEventListener를 쓰면 HTML은 내용만, 동작은 이 파일에서만 관리해서 역할이 나뉘어요.
// - 동작을 고치거나 찾을 때 이 파일 한 곳만 보면 돼서 유지보수가 쉬워요.
// - 같은 요소의 같은 이벤트에 여러 함수를 연결할 수 있고, 필요하면 removeEventListener로 뗄 수도 있어요.
// - 인라인 속성(onclick, style)을 쓰지 않는 것이 이 프로젝트의 규칙이에요.

// ========== 0. 준비: 요소 가져오기와 기준값 ==========
const root = document.documentElement; // <html> 태그
root.classList.add('js'); // CSS에게 "JS가 켜졌어요"라고 알려줘요 (스크롤 애니메이션용)

const header = document.querySelector('#header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top');
const fadeItems = document.querySelectorAll('.fade-in');
const form = document.querySelector('#contact-form');
const successMessage = document.querySelector('#form-success');
const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');

// 기준값 (바꾸면 README에도 적기!)
const SCROLL_TOP_POINT = 300; // 이만큼 내려가면 맨 위로 버튼 등장
const NAV_CHANGE_POINT = 60; // 이만큼 내려가면 헤더 배경 등장
const REVEAL_THRESHOLD = 0.2; // 20%가 보이면 스크롤 애니메이션 실행
const GITHUB_USER = 'mirimgo';

// ========== 1. 햄버거 메뉴 ==========
const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', '메뉴 열기');
};

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active'); // 열리면 true, 닫히면 false
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// ========== 2. 부드러운 스크롤 ==========
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // 순간이동하는 기본 동작 막기
    const target = document.querySelector(link.getAttribute('href')); // 예: '#about'
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    closeMenu(); // 모바일 메뉴 닫기
  });
});

// ========== 3. 스크롤에 따라 바뀌는 것들 ==========
const handleScroll = () => {
  const y = window.scrollY; // 지금 얼마나 내려왔는지(px)
  header.classList.toggle('scrolled', y > NAV_CHANGE_POINT);
  scrollTopBtn.classList.toggle('show', y > SCROLL_TOP_POINT);
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 스크롤된 채로 새로고침해도 바로 맞게 보이도록 한 번 실행

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== 4. 다크 모드 ==========
let theme = localStorage.getItem('theme') || 'light'; // 상태

const renderTheme = () => {
  root.dataset.theme = theme; // <html data-theme="dark">
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'
  );
};

renderTheme(); // 처음 열었을 때 저장된 테마로 그리기

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark'; // ① 상태 바꾸기
  localStorage.setItem('theme', theme); // ② 저장하기
  renderTheme(); // ③ 화면 다시 그리기
});

// ========== 5. 스크롤 애니메이션 ==========
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // 한 번 나타나면 감시 끝
      }
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

fadeItems.forEach((item) => observer.observe(item));

// ========== 6. 폼 유효성 검사 ==========
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 칸마다 검사 규칙: 문제가 있으면 에러 문구, 없으면 빈 문자열
const rules = {
  name: (value) => (value.trim() === '' ? '이름을 입력해 주세요.' : ''),
  email: (value) => {
    if (value.trim() === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 맞지 않아요. 예) hello@example.com';
    return '';
  },
  message: (value) => (value.trim() === '' ? '메시지를 입력해 주세요.' : ''),
};

const checkField = (input) => {
  const errorText = rules[input.name](input.value); // 상태 계산
  const group = input.closest('.form-group');
  group.querySelector('.error-message').textContent = errorText; // 화면: 에러 문구
  input.classList.toggle('invalid', errorText !== ''); // 화면: 빨간 테두리
  return errorText === ''; // 통과하면 true
};

// 입력할 때마다 그 칸만 다시 검사
form.addEventListener('input', (event) => {
  if (event.target.name in rules) {
    checkField(event.target);
  }
  successMessage.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); // 새로고침 막기
  const { name, email, message } = form.elements;
  const results = [name, email, message].map(checkField);

  if (!results.every((ok) => ok)) return; // 하나라도 실패면 멈춤

  successMessage.textContent = `${name.value}님, 메시지가 잘 전송되었어요!`;
  form.reset();
});

// ========== 7. GitHub 프로젝트 불러오기 ==========
let projectState = { status: 'loading', repos: [] }; // 상태: loading | success | error | empty

const setProjectState = (newState) => {
  projectState = { ...projectState, ...newState }; // 상태 바꾸고
  renderProjects(); // 화면 다시 그리기
};

// innerHTML에 넣기 전에 < > & 를 안전한 글자로 바꿔요
const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const createCard = ({ name, description, language, html_url }) => `
  <article class="project-card">
    <h3>${escapeHtml(name)}</h3>
    <p>${escapeHtml(description ?? '아직 설명이 없어요.')}</p>
    <div class="project-meta">
      <span class="project-lang">${language ?? '기타'}</span>
      <a class="project-link" href="${html_url}" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
    </div>
  </article>
`;

const renderProjects = () => {
  const { status, repos } = projectState;
  projectsGrid.innerHTML = ''; // 일단 카드 영역을 비우고
  projectsStatus.classList.toggle('status-error', status === 'error');

  if (status === 'loading') {
    projectsStatus.innerHTML = `
      <div class="spinner"></div>
      <p>프로젝트를 불러오는 중이에요...</p>`;
  } else if (status === 'error') {
    projectsStatus.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button type="button" class="btn btn-primary retry-btn">다시 시도</button>`;
  } else if (status === 'empty') {
    projectsStatus.innerHTML = `<p>표시할 프로젝트가 없습니다.</p>`;
  } else {
    projectsStatus.innerHTML = '';
    projectsGrid.innerHTML = repos.map(createCard).join('');
  }
};

const fetchProjects = async () => {
  setProjectState({ status: 'loading' });
  try {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`요청 실패: ${response.status}`); // 403, 404 등
    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork); // 포크한 저장소 빼기
    setProjectState({ status: repos.length === 0 ? 'empty' : 'success', repos });
  } catch (error) {
    console.error(error);
    setProjectState({ status: 'error' });
  }
};

// 이벤트 위임: "다시 시도" 버튼은 에러가 났을 때 JS가 나중에 만들어 넣는 버튼이라서
// 페이지를 처음 읽을 때는 아직 없어요. 그래서 버튼에 직접 연결하지 않고
// 처음부터 있는 부모(projectsStatus)에 addEventListener를 한 번만 걸어 두고,
// 클릭된 대상이 retry-btn일 때만 실행해요.
// 이렇게 하면 화면이 다시 그려져 버튼이 새로 만들어져도 이벤트를 다시 연결할 필요가 없고,
// HTML에 onclick을 쓰지 않아도 돼서 동작을 이 파일 한 곳에서 관리할 수 있어요.
projectsStatus.addEventListener('click', (event) => {
  if (event.target.classList.contains('retry-btn')) {
    fetchProjects();
  }
});

fetchProjects();
