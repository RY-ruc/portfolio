# Ryu Chaeyeon — 3D Portfolio

빌드 과정 없는 정적 사이트(HTML, CSS, JavaScript)입니다.

## 구조
- `index.html` : 페이지 뼈대
- `css/style.css` : 디자인
- `js/projects.js` : 작품 데이터
- `js/app.js` : 목록, 상세, 필터, 이미지 확대
- `img/<작품 id>/` : 작품별 이미지

## 실행
`index.html`을 브라우저로 엽니다. GitHub Pages에는 이 폴더의 내용물을 저장소 최상위에 올립니다.

## 작품 추가·수정
`js/projects.js`의 배열 항목을 복사해 수정합니다. 배열 순서가 화면 순서입니다.

| 키 | 뜻 |
|---|---|
| `id` | 주소에 쓰는 영문 이름 (`#id`) |
| `title`, `sub` | 제목, 부제 |
| `cat` | `Character` 또는 `Environment` |
| `thumb` | 정사각형 썸네일 |
| `period`, `time`, `stats` | 기간, 작업 시간, 폴리곤 (없으면 생략) |
| `tools` | 사용 툴 목록 |
| `sec` | `[섹션 제목, [{cols: 열 수(1~5), imgs: [경로]}]]` |

## 남은 할 일
- Hunter의 정식 이름, 작업 기간·시간 확정
- 연락처 추가
- 팀 작업물과 외부 에셋의 담당 범위·출처 표기
