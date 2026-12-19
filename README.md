# flash-card

문제 JSON을 플래시카드로 한 장씩 넘겨 보는 정적 웹 사이트. 빌드 단계와 외부 라이브러리가 없다.

## 로컬 실행

`file://`로 연 페이지는 `fetch`가 막히므로 로컬 서버가 필요하다.

```bash
python3 -m http.server 8000
```

그다음 브라우저에서 `http://localhost:8000`을 연다.

## 테스트

Node 20 이상이 필요하다.

```bash
node --test
```

## 과목평가 요약본

상단의 "과목평가" 버튼을 누르면 `summary/final_exam_summary.md`를 읽어 개념 정리 화면으로 바꾼다. Airflow와 Elasticsearch만 표시하며, `# ` 제목마다 한 편으로 나뉜다. 마크다운은 `js/markdown.js`가 해석한다.

노션 [마지막 과목평가 준비](https://www.notion.so/43a4e9fb8d5780e5832cdd15d0145a25)의 내용을 반영했다. `#summary-1`은 Airflow, `#summary-2`는 Elasticsearch다. Elasticsearch는 원문에도 제목만 있다. `summary/final_exam_summary.md`는 문구를 유지하고 표·코드 등 표시 형식만 변환한 파일이며, 이미지 11개는 `summary/images/`에 저장했다. 가져온 원문은 `summary/notion-final-exam-source.md`에 별도로 보관한다.

## 문제 파일

`questions.json`의 모양과 규칙은 [questions-format.md](questions-format.md)를 본다.

현재 문제 카드는 과목평가 개념 정리의 Airflow 1.1~1.19 범위에서 만든 기초 문제 40개다. 객관식 28개, 단답형 8개, 짧은 서술형 4개이며, 각 해설 끝에 해당 절 번호를 출처로 표시한다.

## 배포

- 저장소: https://github.com/seophohoho/flash-card
- 배포 주소: https://flash-card-alpha-eight.vercel.app
- `main`에 push하면 Vercel이 자동으로 배포한다. 빌드 단계는 없다.
- 배포 상태는 `npx vercel ls` 또는 Vercel 대시보드에서 본다.
