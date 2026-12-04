import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  Award,
  GraduationCap,
  Trophy,
  CheckCircle2,
  FolderPlus,
  X,
  User,
  Paperclip,
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  Code2,
  MonitorPlay,
  ZoomIn,
  Check,
  ChevronUp,
  BookOpen,
} from "lucide-react";

function Github({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.76.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.93.43.37.82 1.1.82 2.22 0 1.6-.02 2.89-.02 3.28 0 .32.22.69.83.57C20.57 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0Z" />
    </svg>
  );
}

/* ————— 테마 팔레트 ————— */
const THEMES = {
  blue: {
    name: "Slate Blue",
    bg: "#F2F0EB",
    ink: "#2B3440",
    soft: "#6E7684",
    faint: "#A9AEB6",
    line: "#DDD8CE",
    card: "#FFFFFF",
    accent: "#41586E",
    accentMid: "#8FA6BA",
    accentSoft: "#DCE4EA",
    highlight: "#A9C2D6",
    onAccent: "#F4F6F8",
    band2: "#E9E6DF",
  },
};

const mono = "'JetBrains Mono', monospace";
const serif = "'Noto Serif KR', serif";
const sans = "'Pretendard', 'Inter', sans-serif";

const EMAIL = "iode2113@naver.com";
const GITHUB = "https://github.com/youngju9";
const VELOG = "https://velog.io/@youngju9/posts";

/* ————— 이미지 (임베드) ————— */
const IMG = {
  
  };

/* ————— 프로젝트 데이터 ————— */
const projects = [
  {
    no: "05",
    title: "야구 굿즈 커스텀샵",
    subtitle: "야구 굿즈 커스텀 제작·주문 웹사이트",
    overview:
    "사용자가 원하는 디자인의 야구 굿즈를 커스터마이징하고 주문할 수 있도록 제작한 웹 서비스입니다.\n로그인과 마이페이지를 담당하여 비밀번호 변경, 배송지 관리, 주문 조회·취소 등의 기능을 구현했습니다.",
    type: "팀 프로젝트 / 웹",
    stack: ["HTML/CSS", "JavaScript"],
    projectTech: ["HTML/CSS", "JavaScript",],
    tasks: [
     "로그인 이메일 자동완성 및 최근 입력 기록 기능 구현",
     "비밀번호 변경 및 강도 검증 기능 구현",
     "배송지 등록·수정·삭제 기능 구현",
     "주문내역 조회 및 주문 취소 기능 구현",
],
    processTitle: "구현 과정",
    trouble:
      "사용자 입력에 따라 데이터가 변경되는 마이페이지 \n기능을 구현했습니다.\n입력값 검증과 데이터 저장·수정·삭제를 처리하고,\n변경 결과가 화면에 반영되는 흐름을 확인했습니다.",
    learn:
      "로그인과 마이페이지 기능을 구현하며 사용자 입력을 검증하고 데이터를 저장·수정·삭제하는 과정을 경험\n했습니다.\n이를 통해 화면의 동작이 실제 데이터 변경으로 이어지는 기본적인 웹 서비스 처리 방식을 익혔습니다.",
    img: IMG.baseball,
    video: "https://drive.google.com/file/d/1mSRofcFRg6Pm2elrqeqYl5fiv3y4ySMh/preview",
    screenshots: [{
    src: "/images/project1/P1_메인화면.png",
    caption: "서비스 메인 화면",
  },
  {
    src: "/images/project1/P1_비밀번호변경.png",
    caption: "비밀번호 변경 및 강도 검증",
  },
  {
    src: "/images/project1/P1_배송지관리.png",
    caption: "배송지 등록·수정·삭제",
  },],
    codeShots: [
  {
    src: "/images/project1/P1_코드_비밀번호검증.png",
    caption: "비밀번호 변경을 위한 입력값 검증",
  },
  {
    src: "/images/project1/P1_코드_비밀번호변경.png",
    caption: "비밀번호 변경 및 재로그인 처리",
  },
  {
    src: "/images/project1/P1_코드_배송지추가수정.png",
    caption: "배송지 등록 및 수정 처리",
  },
  {
    src: "/images/project1/P1_코드_기본배송지삭제.png",
    caption: "기본 배송지 설정 및 삭제 처리",
  },
],
  },
  
  {
    no: "03",
    title: "CAN I EAT",
    subtitle: "맞춤형 식단 관리 웹 서비스",
    overview:
    "건강 정보를 기반으로 적정 칼로리를 계산하고 식단과 영양 상태를 관리하는 웹 서비스입니다.\nPython · Django 기반으로 식단 데이터를 처리하고, 영양 리포트와 주간 리포트 자동 메일 발송 기능을 구현했습니다.",
    type: "팀 프로젝트 / 웹",
    projectTech: ["Python", "Django", "Firebase", "Celery", "Chart.js"],
    tasks: [
      "건강 정보 기반 적정 칼로리 계산 기능 구현",
      "공공 영양성분 API 연동 및 식단 기록 기능 구현",
      "Celery 기반 주간 리포트 메일 자동 발송 구현",
      "Chart.js 기반 영양 리포트 시각화 구현",
      ],
    processTitle: "구현 과정",
    trouble:
      "영양 리포트를 확인하려면 사용자가 직접 웹 서비스에 접속해야 하는 불편함이 있다고 판단했습니다.\n이를 개선하기 위해 주간 식단 데이터를 리포트로 구성하고, Celery를 활용해 주기적으로 이메일로 자동 발송하는 기능을 구현했습니다.",
    learn:
      "사용자 정보를 기반으로 계산된 데이터가 식단 기록과 영양 리포트로 이어지는 서비스 흐름을 구현하며, 기능 간 데이터 연결의 중요성을 배웠습니다.\n또한 Celery를 활용한 주기적 작업을 구현하며 사용자의 직접적인 요청 없이 실행되는 백그라운드 작업과 자동화 처리 방식을 경험했습니다.",
    img: IMG.canieat,
    video: "https://drive.google.com/file/d/1PJrey-oiKN-zYjm0IpjBkJbgYHuuR3JK/preview",
    screenshots: [
  {
    src: "/images/project2/P2_메인화면.png",
    caption: "서비스 메인 화면",
  },
  {
    src: "/images/project2/P2_식단캘린더.png",
    caption: "날짜별 식단 기록 캘린더",
  },
  {
    src: "/images/project2/P2_API검색결과.png",
    caption: "공공 영양성분 API 기반 음식 검색 결과",
  },
  {
    src: "/images/project2/P2_영양리포트_칼로리추이.png",
    caption: "식단 기록 기반 칼로리 추이 리포트",
  },
  {
    src: "/images/project2/P2_영양리포트_영양소비율.png",
    caption: "영양소 섭취 비율 리포트",
  },
  {
    src: "/images/project2/P2_주간리포트_메일.png",
    caption: "주간 영양 리포트 자동 발송 메일",
  },
],
    codeShots: [
  {
    src: "/images/project2/P2_공공데이터API_음식검색.png",
    caption: "공공 영양정보 API 연동 및 음식 검색",
  },
  {
    src: "/images/project2/P2_식단DB저장_Firebase연동.png",
    caption: "식단 데이터 저장 및 Firebase 연동",
  },
  {
    src: "/images/project2/P2_ChartJS_영양리포트.png",
    caption: "Chart.js 기반 주간 칼로리 추이 시각화",
  },
  {
    src: "/images/project2/P2_Celery_주간데이터집계.png",
    caption: "Celery 기반 주간 식단 데이터 집계",
  },
  {
    src: "/images/project2/P2_Celery_자동메일발송.png",
    caption: "주간 영양 리포트 이메일 자동 발송",
  },
],
  },
  {
    no: "04",
    title: "깨비터",
    subtitle: "충청북도 빈집 활용 모바일 앱",
    overview:
    "충청북도 빈집 공공데이터와 실거래가 정보를 활용해 빈집의 위치와 정보를 탐색할 수 있는 모바일 서비스입니다.\nReact Native 기반으로 지도 탐색과 관심·문의 기능을 구현하고, AI 리모델링 기능을 포함해 빈집 활용 가능성을 확인할 수\n 있도록 구성했습니다.",
    type: "팀 프로젝트 / 모바일 앱",
    projectTech: ["React Native", "JavaScript", "Supabase", "Google Maps API", "Google Places API",],
    tasks: [
  "공공데이터 기반 빈집·실거래가 지도 탐색 기능 구현",
  "등급·지역 필터 및 관심 빈집 저장 기능 구현",
  "FAQ 기반 키워드 매칭 자동 응답 기능 구현",
  "문의하기 페이지와 FAQ 자동 응답 기능 연계",
],
   processTitle: "문제 해결 과정",

trouble:
"지도 기능 구현 중 마커는 표시되지만 지도가 출력되지 않는 문제가 발생했습니다.\nAPI와 앱 설정을 점검한 뒤 개발 일정을 고려해 Google Maps로 전환했고, 이후 동일 문제가 발생했을 때 Cloud Console 설정을 재점검해 결제 계정 미연결을 확인해 해결했습니다.",
    learn:
      "외부 API 연동에서는 코드뿐 아니라 API 활성화, 인증 정보, 프로젝트 설정 등 외부 환경까지 함께 점검해야 한다는 점을 배웠습니다.\n또한 문제 해결에 소요되는 시간과 개발 일정을 함께 고려해 대안을 선택하고 적용하는 과정의 중요성을 경험했습니다.",    
      img: IMG.kkaebi,
    video: "https://drive.google.com/file/d/1DFs058lue1PXzspEVJ7jhD1h7Crbltj_/preview",
    // 캡처 추가 방법: { src: 이미지경로, caption: "한 줄 설명" } 객체를 배열에 넣으세요
    screenshots: [
  {
    src: "/images/project3/P3_메인화면.png",
    caption: "서비스 메인 화면",
  },
  {
    src: "/images/project3/P3_지도_매물조회.png",
    caption: "지도 기반 빈집 위치 탐색",
  },
  {
    src: "/images/project3/P3_빈집상세.png",
    caption: "빈집 상세 정보 및 실거래가 조회",
  },
  {
    src: "/images/project3/P3_주변편의시설.png",
    caption: "빈집 주변 편의시설 조회",
  },
  {
    src: "/images/project3/P3_FAQ자동응답.png",
    caption: "FAQ 기반 키워드 자동 응답",
  },
  {
    src: "/images/project3/P3_문의하기.png",
    caption: "FAQ 연계 추가 문의 접수",
  },
],
    codeShots: [
  {
    src: "/images/project3/P3_코드_등급지역_통합필터링.png",
    caption: "검색어·등급·지역 조건 통합 필터링",
  },
  {
    src: "/images/project3/P3_지도_동이름마커_코드.png",
    caption: "빈집 위치 기반 지도 마커 표시",
  },
  {
    src: "/images/project3/P3_지역평균금액출력_코드.png",
    caption: "지역 평균 실거래가 및 평당 시세 출력",
  },
  {
    src: "/images/project3/P3_코드_주변편의시설_API조회.png",
    caption: "Google Places API 기반 주변 편의시설 조회",
  },
  {
    src: "/images/project3/P3_코드_관심등록_저장삭제.png",
    caption: "관심등록 저장 및 삭제",
  },
  {
    src: "/images/project3/P3_코드_FAQ_대화흐름.png",
    caption: "FAQ 선택에 따른 자동 응답 및 문의 연계",
  },
],
  },
  {
    no: "02",
    title: "연연(緣緣)",
    subtitle: "연애상담, 사주궁합 웹 서비스",
    overview:
    "연애 상담과 사주 궁합 서비스를 제공하는 웹 서비스입니다.\nJava · Spring Boot 기반으로 서버 검색과 페이지네이션을 구현하고, OpenAI API 응답을 서비스 데이터로 변환하여 관리자 \n상담 분석 기능과 연동했습니다.",
    type: "팀 프로젝트 / 웹",
    projectTech: ["Java", "Spring Boot", "JPA", "PostgreSQL", "OpenAI API" ],
    tasks: [
   "회원·상담·게시글 대상 서버 검색 기능 구현",
   "검색 결과 페이지네이션 및 조회 개수 선택 구현",
   "OpenAI API 연동 및 상담 분석 프롬프트 구성",
   "AI 응답 JSON의 DTO 변환 및 관리자 화면 연동",
],
   processTitle: "문제 해결 과정",

trouble:
"기존에는 현재 페이지의 데이터만 검색되어 전체 결과를 확인하기 어려웠습니다.\n검색 조건을 서버 조회에 적용하고, 검색 결과에 맞춰 페이지네이션이 동작하도록 개선했습니다.\n페이지당 조회 개수 선택 기능도 추가해 탐색 편의성을 높였습니다.",
    learn:
      "검색 조건부터 서버 조회, 페이지네이션까지 하나의 데이터 흐름으로 연결해 처리하는 과정을 경험했습니다.\n또한 OpenAI API 연동을 통해 프롬프트 설계, 응답 구조 정의, JSON 응답의 DTO 변환과 화면 연동까지 이어지는 전체 처리 흐름을 이해할 수 있었습니다.",    
      
    video: "https://drive.google.com/file/d/12eGWRf-w4Gi7wQzf9ybh2p4ZjnR9PgHh/preview",
    // 캡처 추가 방법: { src: 이미지경로, caption: "한 줄 설명" } 객체를 배열에 넣으세요
    screenshots: [
  {
    src: "/images/project4/P4_메인화면.png",
    caption: "서비스 메인 화면",
  },
  {
    src: "/images/project4/P4_서버검색결과.png",
    caption: "검색 조건을 적용한 서버 검색 결과",
  },
  {
    src: "/images/project4/P4_연애상담목록.png",
    caption: "상담 목록 검색 결과 페이지네이션",
  },
  {
    src: "/images/project4/P4_AI상담분석실행.png",
    caption: "OpenAI API 기반 상담 분석 실행",
  },
  {
    src: "/images/project4/P4_AI상담분석결과.png",
    caption: "AI 상담 분석 결과 출력",
  },
],
    codeShots: [
  {
    src: "/images/project4/P4_회원검색조건_1_코드.PNG",
    caption: "회원 검색을 위한 동적 검색 조건 구성",
  },
  {
    src: "/images/project4/P4_회원검색조건_2_코드.PNG",
    caption: "검색 조건 적용 및 페이지 단위 조회",
  },
  {
    src: "/images/project4/P4_공통페이지네이션_코드.PNG",
    caption: "페이지 그룹·조회 개수 선택 공통 페이지네이션",
  },
  {
    src: "/images/project4/P4_AI프롬프트설계_코드.PNG",
    caption: "AI 상담 분석을 위한 프롬프트 구성",
  },
  {
    src: "/images/project4/P4_OpenAI_API호출_코드.PNG",
    caption: "OpenAI API 요청 구성 및 호출",
  },
  {
    src: "/images/project4/P4_AI응답DTO변환_코드.PNG",
    caption: "AI 응답 JSON의 DTO 변환",
  },
],
  },

  {
    no: "01",
    title: "Todo Collab",
    subtitle: "GitHub 기반 협업 할 일 관리 서비스",
    status: "in-progress",
    personal: false,
    overview:
      "Java · Spring Boot 기반의 할 일 관리 서비스입니다.\nGitHub Issue, Branch, Pull Request, Code Review를 활용하여 팀원과 협업하며 기능 개발과 테스트를 진행하고 있습니다.",
    type: "팀 프로젝트 / 웹",
    projectTech: [
      "Java",
      "Spring Boot",
      "JPA",
      "Thymeleaf",
      "Git",
      "GitHub",
      "JUnit",
      "AssertJ",
    ],
    tasks: [
      "할 일 등록·수정·상세 조회 기능 구현",
      "반복·일회성 일정 설정 및 입력값 유효성 검증 구현",
      "일정 유형 변경에 따른 데이터 및 완료 상태 관리",
      "JUnit·AssertJ 테스트 작성 및 회귀 테스트",
      "GitHub Issue·PR 기반 작업 관리 및 팀원 코드 리뷰",
    ],
    processTitle: "협업 및 문제 해결 과정",
    trouble:
      "기능 개발 중 팀원의 Pull Request를 검토해야 하는 상황에서 Git Worktree를 활용하여 기존 작업을 유지하면서 별도의 환경에서 코드 리뷰와 테스트를 진행했습니다. 이후 Git Stash를 활용하여 작업 내용을 보존하고 최신 main 브랜치의 변경 사항을 반영했습니다.",
    learn:
      "Issue 단위의 작업 관리부터 브랜치 생성, 코드 리뷰, 테스트, 병합까지 이어지는 협업 과정을 경험하고 있습니다. AI를 활용한 개발 과정에서도 코드의 동작을 이해하고 직접 테스트하며 변경 사항을 검증하는 과정의 중요성을 배웠습니다.",
    github: "https://github.com/youngju9/todo-collab",
    screenshots: [],
    codeShots: [],
  },
];
const orderedProjects = [
  projects[4], // Todo Collab
  projects[3], // 연연
  projects[1], // CAN I EAT
  projects[2], // 깨비터
  projects[0], // 야구 굿즈 커스텀샵
];

/* ————— 스킬 데이터 ————— */
const skillGroups = [
  { cat: "Frontend", items: "웹 화면 구성 · 사용자 흐름 설계"},
  { cat: "Backend", items: "REST API 구현 · 데이터 처리 · API 연동" },
  { cat: "Mobile", items: "React Native 앱 개발 · 스토어 출시" },
  { cat: "Collaboration", items: "Figma · Notion 기반 협업" },

];

const skillBars = [
  { name: "HTML/CSS · JavaScript", note: "반응형 UI · 사용자 화면 구현",pct:88,},
  { name: "Python · Django", note: "REST API 구현 · 데이터 처리",pct:84,},
  { name: "React Native", note: "모바일 UI · 기능 구현",pct:86,},
  { name: "Firebase · Supabase", note: "인증 · 데이터 저장 · 연동",pct:84,},
  { name: "Figma · Notion", note: "화면 설계 · 프로젝트 협업",pct:88, },
];

/* ————— 자격증 / 교육 분리 ————— */
const certList = [
  { name: "정보처리기사", org: "한국산업인력공단 · 2026.09" },
  { name: "정보처리산업기사", org: "한국산업인력공단 · 2026.09" },
  { name: "컴퓨터활용능력 2급", org: "대한상공회의소 · 2026.06" },
];
const eduList = [
  {
    name: "자바와 생성형 AI를 활용한 차세대 CRM 플랫폼 개발",
    org: "하이미디어 성남캠퍼스\n2026.02 – 2026.08",
  },

  
  {
    name: "2026년 충청북도 공공데이터·AI 활용 창업경진대회",
    award: "최우수상",
    org: "충청북도 · 충북과학기술혁신원 주최 \n팀 프로젝트 '깨비터' · 2026.08",
  },
  
];

/* ————— 형광펜 하이라이트 (기울어진 마커, 아래 절반) ————— */
function Hi({ children, t }) {
  return (
    <span
      style={{
        backgroundImage: `linear-gradient(100deg, transparent 1%, ${t.highlight}D9 7%, ${t.highlight}B3 93%, transparent 99%)`,
        backgroundSize: "100% 40%",
        backgroundPosition: "0 88%",
        backgroundRepeat: "no-repeat",
        padding: "0 6px",
      }}
    >
      {children}
    </span>
  );
}

/* ————— 폴더 탭 ————— */
function FolderTab({ label, color, textColor }) {
  return (
    <div
      style={{
        display: "inline-block",
        background: color,
        color: textColor,
        fontFamily: mono,
        fontSize: 12,
        padding: "6px 22px 5px",
        borderRadius: "8px 8px 0 0",
        position: "relative",
        top: 1,
      }}
    >
      {label}
    </div>
  );
}

/* ————— 스킬 바 (스크롤 도달 시 채워짐) ————— */
function SkillBar({ s, t }) {
  const ref = useRef(null);
  const [fill, setFill] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ob = new IntersectionObserver(
      ([e]) => e.isIntersecting && setFill(true),
      { threshold: 0.4 }
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 9 }}>
        <span style={{ fontSize: 14.5, fontWeight: 700, color: t.accent }}>{s.name}</span>
        <span style={{ fontSize: 12.5, color: t.soft, flex: 1 }}>{s.note}</span>
        
      </div>
      <div style={{ height: 9, background: t.band2, borderRadius: 5, overflow: "hidden" }}>
        <div
          style={{
            width: fill ? `${s.pct}%` : "0%",
            height: "100%",
            background: t.accent,
            borderRadius: 5,
            transition: "width 1.1s cubic-bezier(0.22,1,0.36,1)",
          }}
        />
      </div>
    </div>
  );
}

/* ————— 자격증/교육 슬라이드 목록 ————— */
function PagedCerts({ title, Icon, items, per = 3,contentPadding = 25, t }) {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(items.length / per);
  const slice = items.slice(page * per, page * per + per);
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 14px" }}>
        <Icon size={17} color={t.accent} />
        <span style={{ fontFamily: serif, fontSize: 17, fontWeight: 700 }}>{title}</span>
        
      </div>
      <div key={page} style={{ minHeight: 180, animation: "fadeUp 0.35s ease" }}>
        {slice.map((c) => (
          <div key={c.name} style={{ marginBottom: 11, paddingLeft: contentPadding }}>
            <div style={{ marginBottom: 4 }}>
  <p
    style={{
      fontSize: 14,
      fontWeight: 600,
      margin: 0,
    }}
  >
    {c.name}
  </p>

  {c.award && (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginTop: 4,
        color: t.accent,
        fontSize: 13,
        fontWeight: 700,
      }}
    >
      <Trophy size={14} />
      <span>{c.award}</span>
    </div>
  )}
</div>
            <p style={{ fontSize: 12, color: t.soft, margin: "1px 0 0",whiteSpace: "pre-line" }}>{c.org}</p>
          </div>
        ))}
      </div>
      {pages > 1 && (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      marginTop: 26,
    }}
  >
    <button
      onClick={() => setPage((page - 1 + pages) % pages)}
      aria-label="이전"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 26,
        height: 26,
        background: t.card,
        border: `1px solid ${t.line}`,
        borderRadius: "50%",
        color: t.accent,
        cursor: "pointer",
      }}
    >
      <ChevronLeft size={15} />
    </button>

    <span style={{ fontFamily: mono, fontSize: 11.5, color: t.faint }}>
      {page + 1} / {pages}
    </span>

    <button
      onClick={() => setPage((page + 1) % pages)}
      aria-label="다음"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 26,
        height: 26,
        background: t.card,
        border: `1px solid ${t.line}`,
        borderRadius: "50%",
        color: t.accent,
        cursor: "pointer",
      }}
    >
      <ChevronRight size={15} />
    </button>
  </div>
)}
    </div>
  );
}

/* ————— 섹션 헤더 바 ————— */
function SectionBar({ no, en, ko, t }) {
  return (
    <div
      style={{
        background: t.accent,
        color: t.onAccent,
        padding: "10px 26px",
        display: "flex",
        alignItems: "baseline",
        gap: 12,
        borderRadius: "10px 10px 0 0",
      }}
    >
      <span style={{ fontFamily: mono, fontSize: 13, opacity: 0.75 }}>{no}</span>
      <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em" }}>
        {en} <span style={{ fontWeight: 400, opacity: 0.85 }}>— {ko}</span>
      </span>
      <span className="bar-credit" style={{ marginLeft: "auto", fontFamily: mono, fontSize: 11, opacity: 0.6 }}>
        Lee Youngju · Portfolio
      </span>
    </div>
  );
}

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ob = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShown(true),
      { threshold: 0.12 }
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  return [
    ref,
    {
      opacity: shown ? 1 : 0,
      transform: shown ? "translateY(0)" : "translateY(26px)",
      transition: "opacity 0.8s ease, transform 0.8s ease",
    },
  ];
}

function Section({ children, id }) {
  const [ref, style] = useReveal();
  return (
    <div id={id} ref={ref} style={{ maxWidth: 960, margin: "0 auto", padding: "70px 24px 0", ...style }}>
      {children}
    </div>
  );
}

/* ————— 프로젝트 폴더 ————— */
function ProjectFolder({ p, active, onClick, t }) {
  const [hover, setHover] = useState(false);
  // 개인 프로젝트는 그린 계열로 구분
  const deep = p.personal ? "#5F7B70" : t.accent;
  const mid = p.personal ? "#9DBF9E" : t.accentMid;
  const soft = p.personal ? "#E4ECE8" : t.accentSoft;
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ cursor: "pointer" }}
    >
      {/* 폴더 탭 */}
      <div
        style={{
          width: 96,
          height: 17,
          background: active ? deep : mid,
          borderRadius: "9px 9px 0 0",
          transition: "background 0.25s",
        }}
      />
      {/* 폴더 몸통 */}
      <div
        style={{
          background: active ? deep : soft,
          color: active ? t.onAccent : t.ink,
          borderRadius: "0 12px 12px 12px",
          padding: "22px 22px 20px",
          minHeight: 128,
          transform: hover && !active ? "translateY(-5px)" : "translateY(0)",
          boxShadow: hover
            ? "0 16px 32px -16px rgba(0,0,0,0.28)"
            : "0 6px 18px -12px rgba(0,0,0,0.2)",
          transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <p
          style={{
            fontFamily: mono,
            fontSize: 11,
            margin: "0 0 6px",
            display: "flex",
            alignItems: "center",
            gap: 7,
          }}
        >
          <span style={{ opacity: 0.65 }}>PROJECT {p.no}</span>
          <span
            style={{
              fontFamily: sans,
              fontSize: 10,
              fontWeight: 700,
              background: active
                ? "rgba(255,255,255,0.25)"
                : p.personal
                ? "#5F7B70"
                : t.accent,
              color: "#FDFCF8",
              padding: "2px 8px",
              borderRadius: 4,
              letterSpacing: "0.03em",
            }}
          >
            {p.personal ? "개인" : "팀"}
          </span>
          {p.status === "planned" ? (
            <span
              style={{
                fontFamily: sans,
                fontSize: 10,
                fontWeight: 600,
                border: `1px solid ${active ? "rgba(255,255,255,0.4)" : "#9DBF9E"}`,
                color: active ? t.onAccent : "#5F7B70",
                padding: "1.5px 7px",
                borderRadius: 4,
              }}
            >
              기획 중
            </span>
          ) : (
            <span
              style={{
                fontFamily: sans,
                fontSize: 10,
                fontWeight: 600,
                border: `1px solid ${active ? "rgba(255,255,255,0.4)" : mid}`,
                color: active ? t.onAccent : deep,
                padding: "1.5px 7px",
                borderRadius: 4,
              }}
            >
              {p.status === "in-progress" ? "진행 중" : "완료"}
            </span>
          )}
        </p>
        <p style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, margin: 0 }}>{p.title}</p>
        <p style={{ fontSize: 12.5, opacity: 0.75, margin: "4px 0 0" }}>{p.subtitle}</p>
        
        <p
          style={{
            fontFamily: mono,
            fontSize: 11,
            margin: "16px 0 0",
            opacity: 0.6,
          }}
        >
          {active ? "▾ 닫기" : "▸ 열어보기"}
        </p>
      </div>
    </div>
  );
}

/* ————— 준비 중 폴더 (일반 폴더와 동일 규격) ————— */
function ComingSoonFolder({ t, nextNo }) {
  return (
    <div style={{ opacity: 0.8 }}>
      {/* 폴더 탭 */}
      <div
        style={{
          width: 96,
          height: 17,
          border: `1.5px dashed ${t.faint}`,
          borderBottom: "none",
          borderRadius: "9px 9px 0 0",
          boxSizing: "border-box",
        }}
      />
      {/* 폴더 몸통 — ProjectFolder와 동일한 패딩·구성 */}
      <div
        style={{
          border: `1.5px dashed ${t.faint}`,
          borderRadius: "0 12px 12px 12px",
          padding: "22px 22px 20px",
          minHeight: 128,
          color: t.faint,
          boxSizing: "border-box",
        }}
      >
        <p
          style={{
            fontFamily: mono,
            fontSize: 11,
            margin: "0 0 6px",
            display: "flex",
            alignItems: "center",
            gap: 7,
          }}
        >
          <span style={{ opacity: 0.8 }}>PROJECT {nextNo}</span>
          <span
            style={{
              fontFamily: sans,
              fontSize: 10,
              fontWeight: 600,
              border: `1px dashed ${t.faint}`,
              padding: "1.5px 7px",
              borderRadius: 4,
            }}
          >
            준비 중
          </span>
        </p>
        <p
          style={{
            fontFamily: serif,
            fontSize: 20,
            fontWeight: 700,
            margin: 0,
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: t.soft,
          }}
        >
          <FolderPlus size={18} /> 다음 프로젝트
        </p>
        <p style={{ fontSize: 12.5, opacity: 0.9, margin: "4px 0 0" }}>
          새로운 기록을 준비하고 있어요
        </p>
        <p
          style={{
            fontFamily: mono,
            fontSize: 11,
            margin: "16px 0 0",
            opacity: 0.7,
          }}
        >
          coming soon
        </p>
      </div>
    </div>
  );
}

/* ————— 미디어 빈 자리 표시 ————— */
function MediaPlaceholder({ Icon, label, t }) {
  return (
    <div
      style={{
        height: 220,
        border: `1.5px dashed ${t.line}`,
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        color: t.faint,
        background: t.card,
      }}
    >
      <Icon size={26} strokeWidth={1.5} />
      <p style={{ fontSize: 12.5, margin: 0 }}>{label} 준비 중</p>
    </div>
  );
}

/* ————— 이미지 캐러셀 (좌우 넘기기 + 확대) ————— */
function MediaCarousel({ items, t, onZoom }) {
  const [idx, setIdx] = useState(0);
  const cur = items[idx];
  const arrow = (side) => ({
    position: "absolute",
    top: "50%",
    [side]: 8,
    transform: "translateY(-50%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 30,
    background: "rgba(255,255,255,0.9)",
    border: `1px solid ${t.line}`,
    borderRadius: "50%",
    color: t.accent,
    cursor: "pointer",
  });
  return (
    <div>
      <div
        style={{
          position: "relative",
          height: 220,
          borderRadius: 10,
          overflow: "hidden",
          border: `1px solid ${t.line}`,
          background: "#FFFFFF",
        }}
      >
        <img
          src={cur.src}
          alt={cur.caption || "캡처 이미지"}
          onClick={() => onZoom(cur)}
          style={{
            width: "100%",
            height:"100%",
            objectFit: "contain",
            display: "block",
            cursor: "zoom-in",
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 8,
            right: 10,
            display: "flex",
            alignItems: "center",
            gap: 4,
            fontFamily: mono,
            fontSize: 10.5,
            background: "rgba(255,255,255,0.9)",
            color: t.soft,
            padding: "3px 8px",
            borderRadius: 4,
            pointerEvents: "none",
          }}
        >
          <ZoomIn size={11} /> 클릭해서 크게 보기
        </span>
        {items.length > 1 && (
          <>
            <button onClick={() => setIdx((idx - 1 + items.length) % items.length)} aria-label="이전" style={arrow("left")}>
              <ChevronLeft size={16} />
            </button>
            <button onClick={() => setIdx((idx + 1) % items.length)} aria-label="다음" style={arrow("right")}>
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>
      <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 32,
  }}
>
        <p style={{ fontSize: 12.5, color: t.soft, margin: 0, flex: 1 }}>
          {cur.caption}
        </p>
        {items.length > 1 && (
          <span style={{ fontFamily: mono, fontSize: 11, color: t.faint }}>
            {idx + 1} / {items.length}
          </span>
        )}
      </div>
    </div>
  );
}

/* ————— 미디어 탭 (영상 / 화면 캡처 / 핵심 코드) ————— */
function MediaTabs({ p, t, onZoom }) {
  const shots =
    p.screenshots && p.screenshots.length
      ? p.screenshots
      : p.img
      ? [{ src: p.img, caption: "메인 화면" }]
      : [];
  const codes = p.codeShots || [];
  const [tab, setTab] = useState("video");
  const tabs = [
    { key: "video", label: "시연 영상", Icon: MonitorPlay },
    { key: "shots", label: "실행 화면", Icon: ImageIcon },
    { key: "code", label: "핵심 코드", Icon: Code2 },
  ];
  const isMobile = window.matchMedia(
  "(hover: none) and (pointer: coarse)"
).matches;
  return (
    <div>
      <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
        {tabs.map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12.5,
              fontWeight: tab === key ? 700 : 400,
              background: tab === key ? t.accent : t.card,
              color: tab === key ? t.onAccent : t.soft,
              border: `1px solid ${tab === key ? t.accent : t.line}`,
              borderRadius: 7,
              padding: "7px 13px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>
      <div key={tab} style={{ animation: "fadeUp 0.3s ease" }}>
        {tab === "video" &&
          (p.video ? (
             <>
    {isMobile ? (
  <div
    style={{
      width: "100%",
      aspectRatio: "16 / 9",
      borderRadius: 10,
      border: `1px solid ${t.line}`,
      background: "#000",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <a
      href={p.video.replace("/preview", "/view")}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        padding: "12px 18px",
        borderRadius: 8,
        background: t.accent,
        color: t.onAccent,
        textDecoration: "none",
        fontWeight: 700,
      }}
    >
      시연 영상 보기 (새 창)
    </a>
  </div>
) : (
  <div
    style={{
      width: "100%",
      height: 220,
      borderRadius: 10,
      overflow: "hidden",
      border: `1px solid ${t.line}`,
      background: "#000",
    }}
  >
    <iframe
      src={p.video}
      title={`${p.title} 시연 영상`}
      style={{
        width: "100%",
        height: "100%",
        border: "none",
      }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </div>
)}
            <div
  aria-hidden="true"
  style={{
    height: 32,
  }}
/>
</>
          ) : (
            <MediaPlaceholder Icon={MonitorPlay} label="시연 영상" t={t} />
          ))}
        {tab === "shots" &&
          (shots.length ? (
            <MediaCarousel items={shots} t={t} onZoom={onZoom} />
          ) : (
            <MediaPlaceholder Icon={ImageIcon} label="화면 캡처" t={t} />
          ))}
        {tab === "code" &&
          (codes.length ? (
            <MediaCarousel items={codes} t={t} onZoom={onZoom} />
          ) : (
            <MediaPlaceholder Icon={Code2} label="핵심 코드 캡처" t={t} />
          ))}
      </div>
    </div>
  );
}

/* ————— 프로젝트 상세 ————— */
function ProjectDetail({ p, t, onClose }) {
  const [zoom, setZoom] = useState(null);
  return (
    <div
      style={{
        position: "relative",
        marginTop: 28,
        background: t.bg,
        border: `1px solid ${t.line}`,
        borderRadius: 12,
        padding: "clamp(22px, 4vw, 36px)",
        animation: "fadeUp 0.4s ease",
      }}
    >
      {/* 서류 클립 장식 */}
      <div
        style={{
          position: "absolute",
          top: -17,
          left: 36,
          transform: "rotate(-14deg)",
          color: t.accentMid,
          pointerEvents: "none",
        }}
      >
        <Paperclip size={36} strokeWidth={1.7} />
      </div>
      {/* 상세 헤더 */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "10px 24px",
          marginBottom: 22,
          
        }}
      >
        <div>
          <p
            style={{
              fontFamily: mono,
              fontSize: 12,
              color: t.accentMid,
              margin: "0 0 4px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            PROJECT {p.no}
            <span
              style={{
                fontFamily: sans,
                fontSize: 10.5,
                fontWeight: 700,
                background: p.personal ? "#E4ECE8" : t.accentSoft,
                color: p.personal ? "#5F7B70" : t.accent,
                padding: "2px 9px",
                borderRadius: 4,
              }}
            >
              {p.personal ? "개인 프로젝트" : "팀 프로젝트"}
            </span>
            {p.status === "planned" ? (
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 10.5,
                  fontWeight: 600,
                  background: t.band2,
                  color: t.soft,
                  padding: "2px 9px",
                  borderRadius: 4,
                }}
              >
                기획 중
              </span>
            ) : (
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 10.5,
                  fontWeight: 600,
                  background: "#E4ECE8",
                  color: "#5F7B70",
                  padding: "2px 9px",
                  borderRadius: 4,
                }}
              >
                {p.status === "in-progress" ? "진행 중" : "✓ 완료"}
              </span>
            )}
          </p>
          <h3 style={{ fontFamily: serif, fontSize: "clamp(21px, 4vw, 26px)", fontWeight: 700, margin: 0 }}>
            {p.title}
            <span style={{ fontSize: 14.5, fontWeight: 400, color: t.soft, marginLeft: 12 }}>
              {p.subtitle}
            </span>
          </h3>
          
        </div>
        
        <div
  style={{
    marginLeft: "auto",
    display: "flex",
    alignItems: "flex-start",
    flexShrink: 0,
  }}
>
          <button
            onClick={onClose}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              background: "transparent",
              border: `1px solid ${t.line}`,
              borderRadius: 6,
              padding: "5px 10px",
              fontSize: 12,
              color: t.soft,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            <X size={13} /> 닫기
          </button>
        </div>
      </div>
      {p.overview && (
  <p
  style={{
    width: "100%",
    margin: "18px 0 24px",
    paddingBottom: 18,
    borderBottom: `2px solid ${t.accent}`,
    fontSize: 14,
    lineHeight: 1.8,
    color: t.soft,
    whiteSpace: "pre-line",
  }}
>
  {p.overview}
</p>
)}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: 20,
        }}
      >
        {/* 좌: 담당 업무 + 트러블슈팅 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: t.card, border: `1px solid ${t.line}`, borderRadius: 10, padding: "20px 24px" }}>
            <p style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>
              <CheckCircle2 size={16} color={t.accent} /> {p.tasksLabel || "주요 담당 업무"}
            </p>
            {p.tasks.map((task) => (
              <p key={task} style={{ fontSize: 13.5, color: t.ink, margin: "0 0 7px", paddingLeft: 14, position: "relative", whiteSpace: "pre-line" }}>
                <span style={{ position: "absolute", left: 0, color: t.accentMid }}>•</span>
                {task}
              </p>
            ))}
            <p  style={{fontSize: 14, fontWeight: 700,  margin: "18px 0 12px", color: t.ink, }}>  프로젝트 기술</p>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              {(p.projectTech || p.stack).map((s) => (
                <span
                  key={s}
                  style={{
                    fontFamily: mono,
                    fontSize: 11,
                    background: t.accentSoft,
                    color: t.accent,
                    padding: "3px 9px",
                    borderRadius: 4,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          {p.trouble && (
            <div style={{ background: t.card, border: `1px solid ${t.line}`, borderRadius: 10, padding: "20px 24px",}}>
              <p style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 15, fontWeight: 700, margin: "0 0 10px" }}>
                <CheckCircle2 size={16} color={t.accent} /> {p.processTitle || "구현 과정"}
              </p>
              <p style={{ fontSize: 13.5,lineHeight: 1.75, color: t.ink, margin: 0,whiteSpace: "pre-line", }}>{p.trouble}</p>
            </div>
          )}
        </div>

        {/* 우: 스크린샷(또는 영상) + 배운 점 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {(p.video || p.screenshots?.length > 0 || p.codeShots?.length > 0) && (
            <MediaTabs key={p.no} p={p} t={t} onZoom={setZoom} />
          )}
          {p.github && (
            <div
              style={{
                background: t.card,
                border: `1px solid ${t.line}`,
                borderRadius: 10,
                padding: "20px 24px",
              }}
            >
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  margin: "0 0 12px",
                }}
              >
                GitHub 저장소
              </p>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 13.5,
                  color: t.accent,
                  textDecoration: "underline",
                  overflowWrap: "anywhere",
                }}
              >
                {p.github}
              </a>
            </div>
          )}
          {p.learn && (
            <div style={{ background: t.card, border: `1px solid ${t.line}`, borderRadius: 10, padding: "18px 18px",marginTop: 0, }}>
              <p
  style={{
    display: "flex",
    alignItems: "center",
    gap: 7,
    fontSize: 15,
    fontWeight: 700,
    color: t.ink,
    margin: "0 0 12px",
  }}
>
  <CheckCircle2 size={16} color={t.accent} />
  배운 점
</p>
              <p style={{ fontSize: 13.5,lineHeight: 1.75, color: t.ink, margin: 0, whiteSpace: "pre-line",wordBreak: "keep-all",overflowWrap: "break-word",}}>{p.learn}</p>
            </div>
          )}
        </div>
      </div>

      {/* 확대 보기 */}
      {zoom && (
        <div
          onClick={() => setZoom(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(25,28,32,0.88)",
            zIndex: 300,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            cursor: "zoom-out",
          }}
        >
          <img
            src={zoom.src}
            alt={zoom.caption || "확대 이미지"}
            style={{ maxWidth: "min(960px, 100%)", maxHeight: "82vh", objectFit: "contain", borderRadius: 8 }}
          />
          <p style={{ color: "#E8E6E1", fontSize: 13.5, margin: "14px 0 0", textAlign: "center" }}>
            {zoom.caption} <span style={{ opacity: 0.6 }}>— 화면을 클릭하면 닫힙니다</span>
          </p>
        </div>
      )}
    </div>
  );
}

/* ————— 폴더 인트로 ————— */
// 페이지 로드당 1회만 표시 (배포 후 새로고침에도 1회로 제한하려면
// 아래 변수를 sessionStorage.getItem/setItem("introShown") 방식으로 교체하세요)
let introAlreadyShown = false;

function IntroOverlay({ t, onDone }) {
  const [phase, setPhase] = useState("closed"); // closed → opening → fading

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => setPhase("fading"), 900);
    setTimeout(onDone, 1550);
  };

  const skip = (e) => {
    e.stopPropagation();
    onDone();
  };

  const opening = phase !== "closed";

  return (
    <div
      onClick={open}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 500,
        background: "#E9E6DF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        cursor: "pointer",
        opacity: phase === "fading" ? 0 : 1,
        transform: phase === "fading" ? "scale(1.05)" : "scale(1)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
        pointerEvents: phase === "fading" ? "none" : "auto",
      }}
    >
      {/* 건너뛰기 */}
      <button
  onClick={skip}
  style={{
    position: "absolute",
    top: 24,
    right: 32,
    background: "transparent",
    border: "1px solid rgba(0,0,0,0.15)",
    borderRadius: "20px",
    fontFamily: mono,
    fontSize: 16,
    fontWeight: 500,
    color: t.soft,
    cursor: "pointer",
    padding: "8px 16px",
    transition: "all 0.2s ease",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "rgba(0,0,0,0.05)";
    e.currentTarget.style.transform = "translateY(-1px)";
    e.currentTarget.style.borderColor = "rgba(0,0,0,0.3)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "transparent";
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)";
  }}
>
  Skip Intro →
</button>

      {/* 폴더 */}
      <div style={{ perspective: 900 }}>
        <div style={{ position: "relative", width: 326, height: 228 }}>
          {/* 뒷판 + 탭 */}
          <div style={{ position: "absolute", inset: 0, background: t.accent, borderRadius: "7px 13px 13px 13px" }} />
          <div style={{ position: "absolute", top: -18, left: 0, width: 116, height: 20, background: t.accent, borderRadius: "10px 10px 0 0" }} />
          {/* 상단 견출 탭 (그린 · 코랄) */}
          <div style={{ position: "absolute", top: -15, left: 140, width: 58, height: 17, background: "#9DBF9E", borderRadius: "6px 6px 0 0" }} />
          <div style={{ position: "absolute", top: -15, left: 208, width: 58, height: 17, background: "#DE9A8B", borderRadius: "6px 6px 0 0" }} />
          {/* 안에 든 서류 */}
          <div
            style={{
              position: "absolute",
              left: 19,
              right: 19,
              top: 12,
              height: 200,
              background: "#FFFFFF",
              borderRadius: 4,
              boxShadow: "0 4px 14px rgba(0,0,0,0.14)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              transform: opening ? "translateY(-82px) scale(1.06)" : "translateY(0) scale(1)",
              transition: "transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.25s",
            }}
          >
            {/* 서류 클립 */}
            <div
              style={{
                position: "absolute",
                top: -12,
                left: 18,
                transform: "rotate(-12deg)",
                color: t.accentMid,
                pointerEvents: "none",
              }}
            >
              <Paperclip size={28} strokeWidth={1.7} />
            </div>
            <p style={{ fontFamily: serif, fontSize: 22, fontWeight: 700, color: t.ink, margin: 0 }}>이영주</p>
            <p style={{ fontFamily: mono, fontSize: 12, color: "#5B7C99", margin: 0, letterSpacing: "0.08em" }}>
              BACKEND DEVELOPER
            </p>
          </div>
          {/* 앞면 (열리는 부분) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 186,
              background: `linear-gradient(180deg, ${t.accentMid}, #7E97AD)`,
              borderRadius: "7px 13px 13px 13px",
              transformOrigin: "bottom center",
              transform: opening ? "rotateX(-78deg)" : "rotateX(0)",
              transition: "transform 0.8s cubic-bezier(0.4,0,0.2,1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 -2px 10px rgba(0,0,0,0.08)",
            }}
          >
            {/* 흰 라벨 스티커 */}
            <div
              style={{
                background: "#FDFCF8",
                border: "1px solid #D8D3C8",
                borderRadius: 3,
                padding: "11px 24px",
                boxShadow: "0 2px 7px rgba(0,0,0,0.13)",
                textAlign: "center",
                transform: "rotate(-1.5deg)",
              }}
            >
              <p
                style={{
                  fontFamily: "'Special Elite', 'Courier New', monospace",
                  fontSize: 19,
                  letterSpacing: "0.09em",
                  color: t.ink,
                  margin: 0,
                }}
              >
                PORTFOLIO
              </p>
              <p
                style={{
                  fontFamily: "'Special Elite', 'Courier New', monospace",
                  fontSize: 11,
                  letterSpacing: "0.07em",
                  color: t.soft,
                  margin: "4px 0 0",
                }}
              >
                LEE YOUNGJU
              </p>
            </div>
          </div>
        </div>
      </div>

      <p
        style={{
          fontSize: 13.5,
          color: t.soft,
          margin: 0,
          opacity: phase === "closed" ? 1 : 0,
          transition: "opacity 0.3s",
          animation: "pulseHint 1.8s ease-in-out infinite",
        }}
      >
        폴더를 클릭해서 열어보세요
      </p>
    </div>
  );
}

/* ————— 메인 ————— */
export default function FolderPortfolio() {
  const [openProject, setOpenProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    if (introAlreadyShown) return false;
    // 움직임 최소화 설정 사용자는 인트로 없이 바로 진입
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return false;
    return true;
  });
  const t = THEMES.blue; // 테마 확정: Slate Blue

  const closeIntro = () => {
    introAlreadyShown = true;
    setShowIntro(false);
  };

  /* 사이드 탭 내비게이션: 표지를 지나면 표시 + 현재 섹션 추적 */
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const ids = ["about", "skills", "projects", "vision"];
    // 화면 상단 40% 지점을 기준선으로, 그 위를 지난 마지막 섹션을 현재 섹션으로 판정
    const onScroll = () => {
      setScrolled(window.scrollY > 500);
      const pos = window.scrollY + window.innerHeight * 0.4;
      let cur = "";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pos) cur = id;
      });
      setActiveSection(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // 클립보드 API 미지원 브라우저 대비
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const go = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const indexRows = [
    { no: "01", en: "ABOUT ME", ko: "자기소개", id: "about", bg: t.card, fg: t.ink },
    { no: "02", en: "INFORMATION", ko: "보유 기술 · 자격증 · 활동", id: "skills", bg: t.band2, fg: t.ink },
    { no: "03", en: "EXPERIENCE", ko: "프로젝트", id: "projects", bg: t.accentMid, fg: t.onAccent },
    { no: "04", en: "VISION", ko: "핵심 역량 · 연락처", id: "vision", bg: t.accent, fg: t.onAccent },
  ];

  return (
    <div
      style={{
        fontFamily: sans,
        background: t.bg,
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.30 0 0 0 0 0.26 0 0 0 0 0.22 0 0 0 0.08 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        color: t.ink,
        minHeight: "100vh",
        lineHeight: 1.65,
      }}
    >
      {showIntro && <IntroOverlay t={t} onDone={closeIntro} />}

      {/* ————— 사이드 견출 탭 내비게이션 ————— */}
      {scrolled && !showIntro && (
        <div
          className="side-tabs"
          style={{
            position: "fixed",
            right: 16,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 90,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {[
            { id: "about", no: "01", label: "ABOUT ME" },
            { id: "skills", no: "02", label: "INFORMATION" },
            { id: "projects", no: "03", label: "EXPERIENCE" },
            { id: "vision", no: "04", label: "VISION" },
          ].map((s) => {
            const on = activeSection === s.id;
            return (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: on ? t.accent : t.card,
                  color: on ? t.onAccent : t.soft,
                  borderTop: `1px solid ${on ? t.accent : t.line}`,
                  borderBottom: `1px solid ${on ? t.accent : t.line}`,
                  borderLeft: `1px solid ${on ? t.accent : t.line}`,
                  borderRight: "none",
                  borderRadius: "8px 0 0 8px",
                  padding: "11px 18px 11px 15px",
                  cursor: "pointer",
                  transform: on ? "translateX(0)" : "translateX(40px)",
                  transition: "all 0.25s ease",
                  boxShadow: "0 4px 14px -8px rgba(0,0,0,0.25)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                onMouseLeave={(e) => {
                  if (!on) e.currentTarget.style.transform = "translateX(40px)";
                }}
              >
                <span style={{ fontFamily: mono, fontSize: 12.5 }}>{s.no}</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.07em" }}>
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* ————— 맨 위로 버튼 ————— */}
      {scrolled && !showIntro && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="맨 위로"
          style={{
            position: "fixed",
            bottom: 22,
            right: 22,
            zIndex: 90,
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: t.accent,
            color: t.onAccent,
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 6px 16px -6px rgba(0,0,0,0.3)",
          }}
        >
          <ChevronUp size={19} />
        </button>
      )}

      {/* ————— COVER ————— */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", gap: 6, paddingTop: 34 }}>
          <div style={{ width: 120, height: 14, background: t.accent, borderRadius: "8px 8px 0 0" }} />
          <div style={{ width: 90, height: 14, background: t.accentMid, borderRadius: "8px 8px 0 0" }} />
          <div style={{ width: 70, height: 14, background: t.accentSoft, borderRadius: "8px 8px 0 0" }} />
        </div>
        <div
          style={{
            background: t.card,
            border: `1px solid ${t.line}`,
            borderRadius: "0 12px 12px 12px",
            padding: "clamp(40px, 7vw, 80px) clamp(28px, 6vw, 64px)",
          }}
        >
          <p
            style={{
              fontFamily: serif,
              fontSize: 20,
              fontStyle: "italic",
              color: "#5B7C99",
              margin: "0 0 30px",
            }}
          >
            Developer Portfolio
          </p>
          <h1
            style={{
              fontFamily: serif,
              fontSize: "clamp(30px, 5.5vw, 46px)",
              fontWeight: 700,
              lineHeight: 1.45,
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            기능을 구현하고,
            <br />
            <Hi t={t}>문제를 해결하는</Hi>{" "}
            <Hi t={t}>백엔드 개발자</Hi>
          </h1>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "10px 28px",
              marginTop: 48,
              paddingTop: 20,
              borderTop: `1px solid ${t.line}`,
              fontSize: 13.5,
              color: t.soft,
            }}
          >
            <span>
              <b style={{ color: t.ink, fontWeight: 600 }}></b>&nbsp;&nbsp;이영주 · Backend Developer
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Mail size={13} /> {EMAIL}
            </span>
            {GITHUB && (
  <a
    href={GITHUB}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
      color: "inherit",
      textDecoration: "none",
    }}
  >
    <Github size={13} /> GitHub
  </a>
)}
{VELOG && (
  <a
    href={VELOG}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
      color: "inherit",
      textDecoration: "none",
    }}
  >
    <BookOpen size={13} /> Velog
  </a>
)}
            <a
              href="/resume.pdf"
              download=""
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 600,
                color: t.onAccent,
                background: t.accent,
                textDecoration: "none",
                padding: "8px 18px",
                borderRadius: 6,
              }}
            >
              <Download size={14} /> 이력서 다운로드
            </a>
          </div>
        </div>
      </div>

      {/* ————— INDEX ————— */}
      <Section id="index">
        <div style={{ borderRadius: 12, overflow: "hidden", border: `1px solid ${t.line}` }}>
          {indexRows.map((r) => (
            <div
              key={r.no}
              onClick={() => go(r.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "clamp(14px, 4vw, 36px)",
                background: r.bg,
                color: r.fg,
                padding: "26px clamp(20px, 5vw, 44px)",
                cursor: "pointer",
                transition: "padding-left 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.paddingLeft = "56px")}
              onMouseLeave={(e) => (e.currentTarget.style.paddingLeft = "")}
            >
              <span style={{ fontFamily: serif, fontSize: 26, opacity: 0.45, minWidth: 44 }}>{r.no}</span>
              <span style={{ fontFamily: serif, fontSize: "clamp(19px, 3.4vw, 27px)", fontWeight: 700, letterSpacing: "0.02em" }}>
                {r.en}
              </span>
              <span style={{ flex: 1, height: 1, background: "currentColor", opacity: 0.25, minWidth: 24 }} />
              <span className="index-ko" style={{ fontSize: 13.5, opacity: 0.85 }}>{r.ko}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ————— 01 WHO I AM ————— */}
      <Section id="about">
        <SectionBar no="01" en="ABOUT ME" ko="자기소개" t={t} />
        <div
          style={{
            background: t.card,
            border: `1px solid ${t.line}`,
            borderTop: "none",
            borderRadius: "0 0 12px 12px",
            padding: "clamp(28px, 5vw, 52px)",
            display: "grid",
            gridTemplateColumns: "340px minmax(0, 1fr)",
            gap: 40,
            alignItems: "center",
          }}
        >
          {/* 프로필 카드 */}
          <div style={{ maxWidth: 340, justifySelf: "center", width: "100%" }}>
            <FolderTab label="Profile" color={t.accent} textColor={t.onAccent} />
            <div
              style={{
                background: t.bg,
                border: `1px solid ${t.line}`,
                borderRadius: "0 10px 10px 10px",
                overflow: "hidden",
              }}
            >
              {/* 프로필 사진 자리 — 사진 확정되면 <img>로 교체 */}
              <div
                style={{
                  width: "100%",
                  aspectRatio: "4/4.5",
                  background: t.band2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
  src="/images/profile/profile.jpg"
  alt="이영주 프로필"
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center 15%",
  }}
/>
              </div>
              
            </div>
          </div>

          {/* 소개문 */}
          <div>
            <h2
              style={{
                fontFamily: serif,
                fontSize: "clamp(24px, 4vw, 30px)",
                fontWeight: 700,
                lineHeight: 1.5,
                margin: "0 0 20px",
              }}
            >
              <span style={{ whiteSpace: "nowrap" }}>
              기능의 <Hi t={t}>동작 원리</Hi>를 이해하고, 
              </span>
              <br />
              끝까지 구현하는 <Hi t={t}>백엔드 개발자</Hi>입니다.
            </h2>
            <p style={{ fontSize: 15.5, color: t.ink, margin: 0,lineHeight: 1.8, }}>
              Java와 Spring Boot를 중심으로 서버 기능을 구현하며,<br /> 검색·페이지네이션·외부 API 연동을 경험했습니다. </p>
            <p style={{fontSize: 15.4
            ,  color: t.ink, marginTop: 18,   // ← 이 값으로 문단 간격 조절  lineHeight: 1.8
  }}
>  
              데이터가 처리되고 화면에 전달되는 과정을 이해하고, <br />문제의 원인을 찾아 해결하는 개발을 중요하게 생각합니다.
            </p>
           
          </div>
        </div>
      </Section>

      {/* ————— 02 INFORMATION ————— */}
      <Section id="skills">
        <SectionBar no="02" en="INFORMATION" ko="보유 기술 · 자격증 · 활동" t={t} />
        <div
          style={{
            background: t.card,
            border: `1px solid ${t.line}`,
            borderTop: "none",
            borderRadius: "0 0 12px 12px",
            padding: "clamp(28px, 5vw, 52px)",
          }}
        >
          <div>
            <div style={{ background: t.bg, border: `1px solid ${t.line}`,borderRadius: 10, padding: "26px 26px",width: "100%",alignSelf: "start", }}>
              <div
  style={{
    display: "flex",
    alignItems: "baseline",
    gap: 12,
    marginBottom: 24,
  }}
>
  <p
    style={{
      fontFamily: serif,
      fontSize: 26,
      fontWeight: 700,
      margin: 0,
    }}
  >
    SKILLS
  </p>

  <p
    style={{
      fontSize: 13.5,
      color: t.soft,
      margin: 0,
    }}
  >
    보유 기술
  </p>
</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 24px", padding: "0",marginTop: -6,}}>
            <div
  style={{
    background: t.card,
    border: `1px solid ${t.line}`,
    borderRadius: 10,
    padding: "20px 22px",
  }}
>
    <p style={{ fontSize: 13.5, fontWeight: 700, color: t.accent }}>
      BACKEND
    </p>
    <p style={{ margin: "0 0 6px", fontWeight: 600 }}>
  Java · Spring Boot · JPA
</p>
<p style={{ margin: "0 0 6px" }}>
  Python · Django
</p>
<p style={{ margin: 0, fontSize: 13, color: t.soft }}>
  REST API · 서버 기능 구현 · 외부 API 연동
</p>
  </div>

  <div
  style={{
    background: t.card,
    border: `1px solid ${t.line}`,
    borderRadius: 10,
    padding: "20px 22px",
  }}
>
  <p style={{ fontSize: 13.5, fontWeight: 700, color: t.accent }}>
    DATABASE
  </p>
  <p style={{ margin: "0 0 6px", fontWeight: 600 }}>
    PostgreSQL · SQL
  </p>
  <p style={{ margin: 0, fontSize: 13, color: t.soft }}>
    데이터 조회 · 저장 · 검색 기능 구현
  </p>
</div>

  <div
  style={{
    background: t.card,
    border: `1px solid ${t.line}`,
    borderRadius: 10,
    padding: "20px 22px",
  }}
>

  <p style={{ fontSize: 13.5, fontWeight: 700, color: t.accent }}>
    MOBILE / FRONTEND
  </p>
  <p style={{ margin: "0 0 6px", fontWeight: 600 }}>
    React Native · JavaScript
  </p>
  <p style={{ margin: "0 0 6px" }}>
    TypeScript · HTML · CSS
  </p>
  <p style={{ margin: 0, fontSize: 13, color: t.soft }}>
    모바일 UI · API 연동 · 기능 구현
  </p>
</div>
  <div
  style={{
    background: t.card,
    border: `1px solid ${t.line}`,
    borderRadius: 10,
    padding: "20px 22px",
  }}
>
  <p style={{ fontSize: 13.5, fontWeight: 700, color: t.accent }}>
    TOOLS
  </p>
<p style={{ margin: "0 0 6px", fontWeight: 600 }}>
  Git · GitHub
</p>
<p style={{ margin: "0 0 6px" }}>
  Supabase · Figma · Notion
</p>
<p style={{ margin: 0, fontSize: 13, color: t.soft }}>
  버전 관리 · 코드 리뷰 · 협업 기록
</p>
</div>
</div>
            </div>
            
          </div>

          {/* 자격증 / 교육 구분 */}
          <div
            className="certs-grid"
            style={{
              marginTop: 36,
              paddingTop: 26,
              borderTop: `1px solid ${t.line}`,
            }}
          >
            <PagedCerts title="자격증" Icon={Award} items={certList} per={3} contentPadding={32} t={t} />
            <div className="certs-divider" style={{width: 1, background: t.line, alignSelf: "stretch", }}
/>
            <PagedCerts title="교육 · 기타 활동" Icon={GraduationCap} items={eduList} per={3} contentPadding={25} t={t} />
          </div>
        </div>
      </Section>

      {/* ————— 03 EXPERIENCE (폴더 구조) ————— */}
      <Section id="projects">
        <SectionBar no="03" en="EXPERIENCE" ko="프로젝트" t={t} />
        <div
          style={{
            background: t.card,
            border: `1px solid ${t.line}`,
            borderTop: "none",
            borderRadius: "0 0 12px 12px",
            padding: "clamp(28px, 5vw, 52px)",
          }}
        >
          <p style={{ fontSize: 13.5, color: t.soft, margin: "0 0 24px" }}>
            프로젝트를 선택하면 주요 기능, 담당 역할, 기술 스택을 확인할 수 있습니다.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
              gap: 22,
            }}
          >
            {orderedProjects.map((p, i) => (
              <ProjectFolder
                key={p.no}
                p={p}
                t={t}
                active={openProject === i}
                onClick={() => setOpenProject(openProject === i ? null : i)}
              />
            ))}
            <ComingSoonFolder t={t} nextNo={String(projects.length + 1).padStart(2, "0")} />
          </div>

          {openProject !== null && (
            <ProjectDetail p={orderedProjects[openProject]} t={t} onClose={() => setOpenProject(null)} />
          )}
        </div>
      </Section>

      {/* ————— 04 VISION ————— */}
      <Section id="vision">
        <SectionBar no="04" en="VISION" ko="핵심 역량" t={t} />
        <div
          style={{
            background: t.card,
            border: `1px solid ${t.line}`,
            borderTop: "none",
            borderRadius: "0 0 12px 12px",
            padding: "clamp(36px, 6vw, 60px) clamp(28px, 5vw, 52px)",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: serif,
              fontSize: "clamp(22px, 4.2vw, 32px)",
              fontWeight: 700,
              lineHeight: 1.6,
              margin: "0 0 44px",
            }}
          >
            원리를 이해하고,<Hi t={t}>문제를 해결하며,</Hi>
            <br />
            함께 성장하는 <Hi t={t}>백엔드 개발자가</Hi> 되겠습니다.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 32,
              marginBottom: 54,
            }}
          >
            {[
              { en: "BACKEND", desc: "서버와 데이터의 처리 과정을 이해하며\n안정적인 기능을 구현합니다." },
              { en: "PROBLEM SOLVING", desc: "문제의 원인을 확인하고 대안을 찾아\n끝까지 해결하는 과정을 중요하게 여깁니다." },
              { en: "COLLABORATION", desc: "구현 과정과 해결 내용을 기록하고 공유하며\n함께 이해할 수 있는 개발을 지향합니다." },
            ].map((v) => (
              <div key={v.en}>
                <p style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, color: t.accent, margin: "0 0 10px", letterSpacing: "0.03em" }}>
                  {v.en}
                </p>
                <p
  style={{ fontSize: 13.5, color: t.ink, margin: 0, whiteSpace: "pre-line" }}
>
  {v.desc}
</p>
              </div>
            ))}
          </div>

          <div style={{ borderTop: `1px solid ${t.line}`, paddingTop: 36 }}>
            <p style={{ fontSize: 14.5, color: t.soft, margin: "0 0 20px" }}>
              함께 문제를 해결하며 더 나은 서비스를 만들어가고 싶습니다.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button
                onClick={copyEmail}
                title="클릭하면 이메일 주소가 복사됩니다"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  fontFamily: sans,
                  color: t.onAccent,
                  background: copied ? "#5F7B70" : t.accent,
                  border: "none",
                  padding: "11px 24px",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "background 0.25s",
                }}
              >
                {copied ? (
                  <>
                    <Check size={15} /> 주소가 복사되었습니다!
                  </>
                ) : (
                  <>
                    <Mail size={15} /> {EMAIL}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </Section>

      <div
        style={{
          textAlign: "center",
          padding: "40px 0 36px",
          fontFamily: mono,
          fontSize: 11.5,
          color: t.faint,
        }}
      >
        Think. Build. Refine. — © 2026 Lee Youngju
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseHint {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }
        html { scroll-behavior: smooth; }

        /* ————— 연필 커서 ————— */
        /* 일반 영역: 연필 / 클릭 가능한 요소: 기본 손가락 유지 (사용성 구분) */
        body {
          cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26"><path d="M3 23 L5 17 L18 4 C19 3, 21 3, 22 4 C23 5, 23 7, 22 8 L9 21 Z" fill="%238FA6BA" stroke="%2341586E" stroke-width="1.3"/><path d="M3 23 L5 17 L9 21 Z" fill="%2341586E"/></svg>') 3 23, auto;
        }

        /* ————— 반응형 ————— */
        .certs-grid { display: grid; grid-template-columns: 1fr auto 1fr; gap: 32px; }
        .index-ko { white-space: nowrap; }

        @media (max-width: 680px) {
          .certs-grid { grid-template-columns: 1fr; gap: 28px; }
          .certs-divider { width: 100%; height: 1px; }
        }
        @media (max-width: 560px) {
          .bar-credit { display: none; }
          .index-ko { white-space: normal; text-align: right; font-size: 12px; }
        }
        @media (max-width: 680px) {
          .side-tabs { display: none; }
        }
      `}</style>
    </div>
  );
}
