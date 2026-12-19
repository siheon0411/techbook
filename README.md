# Techbook

IT 운영·개발 학습 핸드북. 주제별 트랙을 폴더 하나씩 둡니다.

| 트랙 | 경로 | 내용 |
|---|---|---|
| 1. 미들웨어 운영 | [`middleware/`](middleware/) | WEB/WAS, HTTP, L4 로드밸런서, JVM, 스레드·커넥션 풀, 세션, 로그, TLS, 장애 대응, 무중단 배포, 그리고 뒤 트랙으로 가는 다리 5강 |
| 2. 컨테이너와 쿠버네티스 | [`kubernetes/`](kubernetes/) | 컨테이너 내부, 이미지, Pod·워크로드, 네트워크·저장소, 설정·보안, 자원·배포, 클러스터 운영과 장애 사례 (기존 WEB/WAS와 비교) |
| 3. 클라우드 | [`cloud/`](cloud/) | VPC, 컴퓨팅, 스토리지·DB, IAM, 매니지드 쿠버네티스, Terraform, 마이그레이션, FinOps, 재해 복구, 공공·금융 클라우드 (온프렘과 비교) |
| 4. 관측과 AIOps | [`aiops/`](aiops/) | 메트릭·로그·추적, APM, SLO와 알림, 장애 대응 체계, 이상 탐지, 원인 추정, 자동 조치, LLM 운영 에이전트 |
| 5. AI 인프라 | [`ai-infra/`](ai-infra/) | LLM 원리, GPU, 모델 서빙, LLM Gateway, RAG·벡터 DB, 에이전트, LLMOps, 보안, 용량과 비용 |

## 로컬에서 보기

빌드 과정 없는 정적 HTML입니다.

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 구조

```
index.html              트랙 목록 (첫 화면)
assets/site.css         공통 스타일
assets/site.js          목차·이동·복사 버튼·읽음 표시
assets/icons/           아이콘
middleware/index.html   트랙 1 (강의 하나 = <article> 하나)
kubernetes/index.html   트랙 2
cloud/index.html        트랙 3
aiops/index.html        트랙 4
ai-infra/index.html     트랙 5
```

## 강의 추가·수정

각 트랙의 `index.html`에 아래 형태의 `<article>`을 넣으면 왼쪽 목차와 첫 화면 목차에 자동으로 들어갑니다.

```html
<article id="l15" data-num="15" data-part="5부 · 관측" data-short="짧은 제목" data-desc="목차에 보일 한 줄 설명">
  <p class="part">5부 · 관측</p>
  <h2><span class="num">15</span>강의 제목</h2>
  ...
</article>
```

새 트랙은 같은 모양의 폴더를 만들고(`<body data-book="트랙 이름">`, `../assets/` 참조) 루트 `index.html`에 링크를 하나 추가합니다.

## GitHub Pages

Settings → Pages → Source: `Deploy from a branch`, Branch: `main`, 폴더 `/ (root)`.
