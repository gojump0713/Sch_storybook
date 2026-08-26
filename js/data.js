/* =========================================================
 * Tstory.ai Project WBS — Data
 * 원본: 광양도서관~Tstory_WBS.xlsx (2026.08.25 ~ 2026.11.05)
 * 원칙: 원본 일정 데이터는 훼손하지 않고 확장 필드만 추가
 *  - status: not_started | in_progress | completed | delayed | hold | null(미입력 → 일정 기준 표시)
 *  - actualProgress: 0~100 | null(미입력 → 진행률 미표시, 임의 생성 금지)
 * ========================================================= */

const PROJECT = {
  name: "Tstory.ai Project WBS",
  subtitle: "광양도서관 파일럿 → 전국도서관대회 → 하반기 서비스 발표회",
  startDate: "2026-08-25",
  endDate: "2026-11-05",
  totalDays: 73,
  totalTasks: 47,
  totalPhases: 11,
  totalMilestones: 9,
  governingMessage:
    "Tstory.ai는 광양도서관 파일럿 검증을 시작으로 10월 고도화, 11월 결제 가능한 정식 서비스 완성을 목표로 추진",
};

/* 3단계 사업 로드맵 */
const STAGES = [
  {
    id: 1,
    label: "PHASE 1",
    title: "광양도서관 파일럿",
    period: "08.25 → 09.19",
    startDate: "2026-08-25",
    endDate: "2026-09-22",
    goals: ["PC 전용 서비스 구축", "09.11 납품 및 구축", "09.18~19 전남독서문화한마당"],
    keyMilestone: "09.11 구축 완료",
    phaseNos: [0, 1, 2, 3, 4, 5, 6],
  },
  {
    id: 2,
    label: "PHASE 2",
    title: "전국도서관대회 고도화",
    period: "09.23 → 10.30",
    startDate: "2026-09-23",
    endDate: "2026-10-30",
    goals: ["반응형 UI/UX · 모바일 대응", "TISA 연동", "전국도서관대회 전시"],
    keyMilestone: "10.21 고도화 서비스 납품",
    phaseNos: [7, 8],
  },
  {
    id: 3,
    label: "PHASE 3",
    title: "정식 서비스 발표",
    period: "10.21 → 11.05",
    startDate: "2026-10-21",
    endDate: "2026-11-05",
    goals: ["PG 결제 · 크레딧/구독", "통합 QA", "TOS/TOT/CenterBridge 연계 데모"],
    keyMilestone: "11.05 하반기 서비스 발표회",
    phaseNos: [9, 10],
  },
];

/* WBS Phase 목록 (11개) */
const PHASES = [
  { no: 0, name: "0. 기획 확정" },
  { no: 1, name: "1. 디자인 (외주 · 와이어프레임 기반)" },
  { no: 2, name: "2. 백엔드 개발" },
  { no: 3, name: "3. 프론트엔드 개발 & 통합" },
  { no: 4, name: "4. 납품/구축 완료" },
  { no: 5, name: "5. 전시 준비" },
  { no: 6, name: "6. 전남독서문화한마당 전시" },
  { no: 7, name: "7. 고도화 개발 (전국도서관대회용)" },
  { no: 8, name: "8. 전국도서관대회 납품/전시" },
  { no: 9, name: "9. 결제 기능 개발 (발표회 준비)" },
  { no: 10, name: "10. 하반기 서비스 발표회 (제주)" },
];

/* 세부 작업 47개 — 원본 Excel WBS 그대로 + 확장 필드 */
const TASKS = [
  { id: 1,  phaseNo: 0, task: "서비스 기획서·WBS 개발 계획 확정 (도서관 협의)", owner: "기획팀/도서관", startDate: "2026-08-25", endDate: "2026-08-25", duration: 1, deliverable: "기획서·WBS 확정", milestone: "체크포인트", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 2,  phaseNo: 0, task: "외주 디자이너·백엔드 개발팀 킥오프 브리핑 (와이어프레임 공유, 일정 협의)", owner: "기획팀", startDate: "2026-08-25", endDate: "2026-08-26", duration: 2, deliverable: "킥오프 회의록", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 3,  phaseNo: 1, task: "와이어프레임(Figma 18페이지) 인수인계 및 스타일가이드 협의", owner: "기획팀/외주디자이너", startDate: "2026-08-26", endDate: "2026-08-27", duration: 2, deliverable: "스타일가이드", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 4,  phaseNo: 1, task: "메인 화면(랜딩) 비주얼 디자인 초안", owner: "외주디자이너", startDate: "2026-08-27", endDate: "2026-08-28", duration: 2, deliverable: "랜딩 디자인 초안", milestone: "★ 메인 화면 디자인 초안", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 5,  phaseNo: 1, task: "서브 화면(17페이지) 비주얼 디자인 초안", owner: "외주디자이너", startDate: "2026-08-28", endDate: "2026-09-01", duration: 5, deliverable: "서브화면 디자인 초안", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 6,  phaseNo: 1, task: "내부 디자인 리뷰 및 피드백", owner: "기획팀", startDate: "2026-09-01", endDate: "2026-09-02", duration: 2, deliverable: "리뷰 코멘트", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 7,  phaseNo: 1, task: "광양도서관 브랜딩(로고·컬러) 반영", owner: "외주디자이너", startDate: "2026-09-02", endDate: "2026-09-03", duration: 2, deliverable: "브랜딩 반영 시안", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 8,  phaseNo: 1, task: "디자인 수정 및 에셋 정리 (아이콘·이미지 export)", owner: "외주디자이너", startDate: "2026-09-03", endDate: "2026-09-05", duration: 3, deliverable: "디자인 에셋", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 9,  phaseNo: 1, task: "디자인 최종 확정 (18페이지 전체)", owner: "외주디자이너/기획팀", startDate: "2026-09-05", endDate: "2026-09-07", duration: 3, deliverable: "최종 디자인(Figma)", milestone: "★ 디자인 완료", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 10, phaseNo: 2, task: "회원가입/로그인/마이페이지/크레딧 API", owner: "개발팀(백엔드)", startDate: "2026-08-25", endDate: "2026-08-28", duration: 4, deliverable: "계정·크레딧 API", milestone: null, status: "in_progress", actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: "2026-08-25" },
  { id: 11, phaseNo: 2, task: "이야기 생성 AI 연동 API", owner: "개발팀(백엔드)", startDate: "2026-08-25", endDate: "2026-09-01", duration: 8, deliverable: "AI 생성 API", milestone: null, status: "in_progress", actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: "2026-08-25" },
  { id: 12, phaseNo: 2, task: "장면 재생성/편집 API", owner: "개발팀(백엔드)", startDate: "2026-08-28", endDate: "2026-09-02", duration: 6, deliverable: "장면 편집 API", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 13, phaseNo: 2, task: "AI 낭독(TTS) API 연동", owner: "개발팀(백엔드)", startDate: "2026-09-01", endDate: "2026-09-03", duration: 3, deliverable: "TTS API", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 14, phaseNo: 2, task: "PDF 저장·공유링크 API", owner: "개발팀(백엔드)", startDate: "2026-09-02", endDate: "2026-09-04", duration: 3, deliverable: "PDF/공유링크 API", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 15, phaseNo: 2, task: "백엔드 통합 테스트", owner: "개발팀(백엔드)/QA팀", startDate: "2026-09-04", endDate: "2026-09-06", duration: 3, deliverable: "백엔드 QA 리포트", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 16, phaseNo: 3, task: "와이어프레임 기반 18페이지 퍼블리싱 구조 작업 (임시 스타일)", owner: "개발팀(프론트)", startDate: "2026-08-28", endDate: "2026-09-03", duration: 7, deliverable: "퍼블리싱 결과물", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 17, phaseNo: 3, task: "백엔드 API 연동 (회원·크레딧·AI 생성)", owner: "개발팀(프론트)", startDate: "2026-09-01", endDate: "2026-09-05", duration: 5, deliverable: "API 연동 결과물", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 18, phaseNo: 3, task: "디자인 확정본 적용 (스타일·에셋 교체)", owner: "개발팀(프론트)", startDate: "2026-09-05", endDate: "2026-09-08", duration: 4, deliverable: "최종 UI 반영", milestone: null, status: null, actualProgress: null, issue: "디자인 완료(09.07)→납품(09.11) 통합 기간 4일, 일정 집중 관리 필요", nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 19, phaseNo: 3, task: "TTS·PDF·공유링크 기능 연동", owner: "개발팀(프론트)", startDate: "2026-09-05", endDate: "2026-09-08", duration: 4, deliverable: "부가기능 연동", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 20, phaseNo: 3, task: "광양도서관 전용 배너/온보딩 문구 반영", owner: "개발팀(프론트)", startDate: "2026-09-07", endDate: "2026-09-08", duration: 2, deliverable: "전용 배너/문구", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 21, phaseNo: 3, task: "통합 QA 및 버그 수정", owner: "QA팀", startDate: "2026-09-08", endDate: "2026-09-10", duration: 3, deliverable: "QA 리포트", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 22, phaseNo: 4, task: "최종 배포 및 검수", owner: "개발팀/QA팀", startDate: "2026-09-11", endDate: "2026-09-11", duration: 1, deliverable: "배포 완료", milestone: "★ 납품 및 구축 완료", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 23, phaseNo: 4, task: "운영 매뉴얼 및 납품 문서 전달", owner: "기획팀", startDate: "2026-09-11", endDate: "2026-09-11", duration: 1, deliverable: "운영 매뉴얼", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 24, phaseNo: 4, task: "도서관측 최종 승인", owner: "도서관", startDate: "2026-09-11", endDate: "2026-09-11", duration: 1, deliverable: "승인 확인", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 25, phaseNo: 5, task: "부스 시연 시나리오/운영 스크립트 작성", owner: "기획팀", startDate: "2026-09-12", endDate: "2026-09-13", duration: 2, deliverable: "시연 시나리오", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 26, phaseNo: 5, task: "현장 디바이스(키오스크·태블릿)·네트워크 점검", owner: "운영팀", startDate: "2026-09-14", endDate: "2026-09-15", duration: 2, deliverable: "점검 체크리스트", milestone: null, status: null, actualProgress: null, issue: "전시장 네트워크 상태 및 동시 접속 시 AI 생성 지연 가능성 사전 점검", nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 27, phaseNo: 5, task: "운영 인력 교육", owner: "운영팀", startDate: "2026-09-16", endDate: "2026-09-16", duration: 1, deliverable: "교육 자료", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 28, phaseNo: 5, task: "최종 리허설", owner: "전체", startDate: "2026-09-17", endDate: "2026-09-17", duration: 1, deliverable: "리허설 결과", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 29, phaseNo: 6, task: "부스 운영 D1", owner: "운영팀", startDate: "2026-09-18", endDate: "2026-09-18", duration: 1, deliverable: "현장 운영", milestone: "★ 전시 D1", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 30, phaseNo: 6, task: "부스 운영 D2 및 이용자 피드백 수집", owner: "운영팀", startDate: "2026-09-19", endDate: "2026-09-19", duration: 1, deliverable: "피드백 원자료", milestone: "★ 전시 D2", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 31, phaseNo: 6, task: "전시 결과 리포트 및 피드백 정리", owner: "기획팀", startDate: "2026-09-21", endDate: "2026-09-22", duration: 2, deliverable: "전시 결과 리포트", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 32, phaseNo: 7, task: "고도화 요구사항 정의 (반응형·모바일·TISA 연동 범위)", owner: "기획팀", startDate: "2026-09-23", endDate: "2026-09-25", duration: 3, deliverable: "고도화 요구사항서", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 33, phaseNo: 7, task: "TISA(틸론 소버린 AI) 연동 설계", owner: "개발팀", startDate: "2026-09-23", endDate: "2026-09-28", duration: 6, deliverable: "연동 설계서", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 34, phaseNo: 7, task: "반응형 UI/UX 리디자인", owner: "디자인팀", startDate: "2026-09-28", endDate: "2026-10-06", duration: 9, deliverable: "반응형 디자인", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 35, phaseNo: 7, task: "모바일 최적화 개발", owner: "개발팀", startDate: "2026-09-29", endDate: "2026-10-10", duration: 12, deliverable: "모바일 대응 빌드", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 36, phaseNo: 7, task: "TISA 연동 개발 및 테스트", owner: "개발팀", startDate: "2026-09-29", endDate: "2026-10-13", duration: 15, deliverable: "TISA 연동 모듈", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 37, phaseNo: 7, task: "통합 QA (반응형·모바일·TISA)", owner: "QA팀", startDate: "2026-10-14", endDate: "2026-10-18", duration: 5, deliverable: "QA 리포트", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 38, phaseNo: 7, task: "전국도서관대회 납품 준비 (배포·문서화)", owner: "개발팀/기획팀", startDate: "2026-10-19", endDate: "2026-10-20", duration: 2, deliverable: "배포 패키지", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 39, phaseNo: 8, task: "고도화 서비스 납품", owner: "개발팀", startDate: "2026-10-21", endDate: "2026-10-21", duration: 1, deliverable: "고도화 서비스 납품", milestone: "★ 고도화 납품 목표", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 40, phaseNo: 8, task: "부스 세팅 및 리허설", owner: "운영팀", startDate: "2026-10-27", endDate: "2026-10-27", duration: 1, deliverable: "부스 세팅", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 41, phaseNo: 8, task: "전국도서관대회 전시 운영 (D1~D3)", owner: "운영팀", startDate: "2026-10-28", endDate: "2026-10-30", duration: 3, deliverable: "현장 운영", milestone: "★ 전국도서관대회", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 42, phaseNo: 9, task: "결제(PG) 연동 설계", owner: "개발팀", startDate: "2026-10-21", endDate: "2026-10-24", duration: 4, deliverable: "결제 연동 설계서", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 43, phaseNo: 9, task: "크레딧/구독 결제 UI·로직 개발", owner: "개발팀", startDate: "2026-10-25", endDate: "2026-10-30", duration: 6, deliverable: "결제 기능", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 44, phaseNo: 9, task: "결제 QA 및 보안 점검", owner: "QA팀", startDate: "2026-10-31", endDate: "2026-11-03", duration: 4, deliverable: "보안 점검 리포트", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 45, phaseNo: 9, task: "TOS/TOT/CenterBridge 연동 데모 시나리오 정리", owner: "기획팀", startDate: "2026-10-26", endDate: "2026-11-03", duration: 9, deliverable: "통합 데모 시나리오", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 46, phaseNo: 9, task: "발표회 리허설", owner: "전체", startDate: "2026-11-04", endDate: "2026-11-04", duration: 1, deliverable: "리허설 결과", milestone: null, status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
  { id: 47, phaseNo: 10, task: "Tstory.ai 결제 포함 라이브 데모 발표", owner: "전체", startDate: "2026-11-05", endDate: "2026-11-05", duration: 1, deliverable: "발표회 데모", milestone: "★ 하반기 서비스 발표회", status: null, actualProgress: null, issue: null, nextAction: null, decisionRequired: false, lastUpdated: null },
];

/* 핵심 마일스톤 9개 */
const MILESTONES = [
  { date: "2026-08-28", title: "메인 화면 디자인 초안", group: "광양도서관 파일럿", note: "메인 화면 비주얼 디자인 1차 시안", taskId: 4 },
  { date: "2026-09-07", title: "디자인 완료", group: "광양도서관 파일럿", note: "18페이지 전체 최종 디자인 확정(외주)", taskId: 9 },
  { date: "2026-09-11", title: "납품 및 구축 완료", group: "광양도서관 파일럿", note: "PC 전용 · 반응형 제외", taskId: 22 },
  { date: "2026-09-18", title: "전남독서문화한마당 전시 시작", group: "광양도서관 파일럿", note: "부스 시연 D1", taskId: 29 },
  { date: "2026-09-19", title: "전남독서문화한마당 전시 종료", group: "광양도서관 파일럿", note: "부스 시연 D2 · 현장 피드백 수집", taskId: 30 },
  { date: "2026-10-21", title: "고도화 서비스 납품 목표", group: "전국도서관대회", note: "반응형 · 모바일 · TISA 연동", taskId: 39 },
  { date: "2026-10-28", title: "전국도서관대회 전시 시작", group: "전국도서관대회(광주)", note: "김대중컨벤션센터, 약 3,500명+ 참관 예상", taskId: 41 },
  { date: "2026-10-30", title: "전국도서관대회 전시 종료", group: "전국도서관대회(광주)", note: "한국도서관협회 주최", taskId: 41 },
  { date: "2026-11-05", title: "하반기 서비스 발표회", group: "제주", note: "TOS·TOT·Tstory.ai·CenterBridge, 결제 기능 포함", taskId: 47 },
];

/* 주요 리스크 (서비스 기획서 · 작업지시서 기준) */
const RISKS = [
  {
    category: "일정",
    title: "디자인 통합 일정",
    highlight: "통합 기간 4일",
    detail: "09.07 디자인 완료 → 09.11 납품까지 4일. 디자인 반영 및 통합 기간이 짧아 일정 집중 관리 필요.",
    response: "와이어프레임 기반 백엔드·프론트 선행 병행 개발, 범위 최소화(PC 전용) 및 일일 진행상황 확인",
  },
  {
    category: "현장 운영",
    title: "전시장 네트워크·동시 접속",
    highlight: null,
    detail: "전시장 네트워크 상태 및 다수 동시 접속 시 AI 생성 지연 가능성.",
    response: "사전 현장 네트워크 점검(09.14~15), 생성 대기 UX 및 오프라인 대비책 마련",
  },
  {
    category: "크레딧 운영",
    title: "크레딧 소진·현장 대기",
    highlight: null,
    detail: "다회 체험 시 크레딧 소진 및 현장 대기 발생 가능성.",
    response: "주간 크레딧 리셋 정책 및 장면 재생성 과금(5크레딧)으로 어뷰징 방지",
  },
  {
    category: "개인정보·콘텐츠",
    title: "아동 이용 콘텐츠 보호",
    highlight: null,
    detail: "아동 이용 가능 서비스 특성에 따른 개인정보 및 생성 콘텐츠 보호 필요.",
    response: "아이디/닉네임 기반 최소 수집, 생성 콘텐츠 모니터링 정책 수립",
  },
];
