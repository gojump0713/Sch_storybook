# Tstory.ai Project WBS Dashboard

Tstory.ai 프로젝트(광양도서관 파일럿 → 전국도서관대회 고도화 → 하반기 서비스 발표회)의
전체 추진 현황을 대표·경영진이 한 화면에서 파악할 수 있는 **보고용 인터랙티브 WBS 대시보드**입니다.

- 프로젝트 기간: 2026.08.25 ~ 2026.11.05 (73일)
- 전체 세부 작업 47개 · WBS Phase 11개 · 핵심 마일스톤 9개
- 기준 자료: `Tstory 서비스기획서`, `광양도서관~Tstory_WBS`, `PRD(작업지시서)`

## 구조

```
index.html      화면 구조 (7개 섹션 + Detail Drawer)
css/style.css   Tstory.ai Visual Identity 기반 스타일
js/data.js      원본 WBS 데이터(JSON) + 확장 필드(status/actualProgress/issue/…)
js/app.js       렌더링·인터랙션 로직 (Vanilla JS, 외부 라이브러리 없음)
```

## 주요 기능

- **Executive Summary**: 전체 일정·WBS 규모·NEXT MILESTONE(D-Day 자동 계산)·Project Status KPI
- **3-Stage Roadmap**: 3단계 확산 전략, 카드 클릭 시 해당 구간 WBS 필터링
- **Interactive Gantt**: Phase 접기/펼치기, 월간/주간 전환, TODAY 라인, 마일스톤 ◆, Hover Tooltip
- **필터·검색**: Phase / 담당 / 상태 필터, 작업명 검색
- **Key Milestones**: 9개 핵심 일정 타임라인, 클릭 시 해당 일정으로 이동
- **Current Focus**: 오늘 날짜 기준 진행 구간 과업 자동 추출
- **Risk & Decision**: 주요 리스크 4건 + 대표 확인 필요사항
- **대표 보고 / 실무 상세 모드**: Phase 중심 축약 ↔ 47개 Task 전체 상세
- 시간 경과율과 실제 진행률을 구분 표기, 실제 진행률 미입력 시 임의 생성하지 않음

## 실행

정적 사이트이므로 `index.html`을 브라우저로 열거나:

```bash
python -m http.server 8000
# http://localhost:8000
```

## 데이터 갱신

`js/data.js`의 `TASKS` 배열에서 각 과업의 `status`, `actualProgress`, `issue`,
`nextAction`, `decisionRequired`, `lastUpdated` 값만 갱신하면 화면 전체에 자동 반영됩니다.
원본 일정 필드(startDate/endDate/duration 등)는 Excel WBS와 동일하게 유지합니다.
