# Techbook

IT 운영·개발 학습 핸드북. 주제별 트랙을 폴더 하나씩 둡니다.

| 트랙 | 경로 | 내용 |
|---|---|---|
| 미들웨어 운영 | [`middleware/`](middleware/) | WEB/WAS, HTTP, JVM, 스레드·커넥션 풀, 세션, 로그, TLS, 장애 대응, 무중단 배포, 컨테이너, 쿠버네티스, 자동화, 모니터링·APM, AIOps |

## 로컬에서 보기

빌드 과정 없는 정적 HTML입니다.

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 구조

```
index.html              트랙 목록 (첫 화면)
middleware/
  index.html            강의 본문 (강의 하나 = <article> 하나)
  assets/site.css       스타일
  assets/site.js        목차·이동·복사 버튼
```

## 강의 추가·수정

`middleware/index.html`에 아래 형태의 `<article>`을 넣으면 왼쪽 목차와 첫 화면 목차에 자동으로 들어갑니다.

```html
<article id="l15" data-num="15" data-part="5부 · 관측" data-short="짧은 제목" data-desc="목차에 보일 한 줄 설명">
  <p class="part">5부 · 관측</p>
  <h2><span class="num">15</span>강의 제목</h2>
  ...
</article>
```

새 트랙은 `middleware/`와 같은 모양의 폴더를 만들고 루트 `index.html`에 링크를 하나 추가합니다.

## GitHub Pages

Settings → Pages → Source: `Deploy from a branch`, Branch: `main`, 폴더 `/ (root)`.
