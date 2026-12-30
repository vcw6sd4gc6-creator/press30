# 오보까지 30초

[게임 시작](https://press30-genrank.workspace-987980.chatgpt.site/) · [44초 시연 영상](https://press30-genrank.workspace-987980.chatgpt.site/demo) · [첫 기사 열기](https://press30-genrank.workspace-987980.chatgpt.site/case/louvre)

AI 답변을 인용하기 전, 가상 신문 마감일보의 편집장이 되어 한 줄을 고칩니다. 한 호는 세 건, 한 건은 30초입니다. 제목이 정확하면 그대로 발행하세요. 시간 초과는 발행 보류로 기록됩니다. 타이머를 끄면 연습할 수 있습니다. 실제 기사나 게시물이 전송되지는 않습니다.

## 실행 방법

Node.js 22 이상과 Python 3.10 이상이 필요합니다. 추가 패키지 설치는 없습니다.

```sh
python3 scripts/package.py
node --test
node scripts/dev.mjs
```

브라우저로 http://127.0.0.1:5173/ 을 여세요. /demo 에는 44초짜리 자막 시연이 있습니다. /case/louvre 는 첫 문제의 고유 주소입니다. 자료 창에서 원문으로 이동할 수 있습니다. 완료한 기기를 공유할 때는 사이트 데이터 삭제로 최근 판정과 연습 설정을 지울 수 있습니다.

## API 연결 및 데이터 검증

[GenRank.com에서 발급한 키](https://www.genrank.com/api-key)는 서버의 GENRANK_API_KEY 비밀 환경 변수로만 지정합니다. 키를 채팅이나 파일, 주소에 넣지 마세요. 로컬에서는 Bash에서 다음처럼 숨김 입력을 쓸 수 있습니다.

```bash
read -rsp 'GenRank API key ' GENRANK_API_KEY
export GENRANK_API_KEY
node scripts/dev.mjs
```

[API v2 문서](https://www.genrank.com/api/v2/docs.md)의 GET /api/v2/questions/results?language=ko&slugs=… 로 질문 6건을 일괄 조회합니다. 호출에는 서버에서만 Authorization 헤더가 추가됩니다. 호스팅 환경에 비밀 환경 변수를 저장한 후 다시 배포하세요. 기사 보관함에 주간 속보가 보이고 주차와 각 AI의 첫 이름이 원문과 일치하는지 확인합니다. 고정판만 보이면 API 연결을 입증할 수 없습니다.

- 고정판 2개 호는 2026년 12월 27일 한국어 지수의 공개 페이지와 보도자료를 직접 대조해 작성했습니다. 실시간 API 응답처럼 표시하지 않습니다.
- 주간 속보는 응답의 엔티티 순서상 첫 번째로 식별된 이름을 서비스당 1개씩 집계합니다. 후보가 동률이면 응답 패널에서 먼저 나온 대상을 사용합니다. 과반이라고 단정하지 않습니다. 이름이 빠지거나 응답이 불완전한 질문은 제외합니다. 최신 측정 주가 같은 질문만 모읍니다. 4주 종합 점수를 재계산하지 않습니다.
- 요청이 들어올 때 유효기간 12시간의 메모리 및 플랫폼 캐시를 확인합니다. 같은 실행 인스턴스의 동시 요청은 합칩니다. 새 응답이 반영되면 주차, 대상, 근거와 답안이 달라집니다. 6초 지연·빈 응답·오류는 이전 자료를 우선 사용하고 30분 뒤 재시도합니다. 캐시는 지역별로 분리될 수 있으니 발급 계정의 한도를 확인하세요.
- 정답은 클라이언트에 포함되며 순위 경쟁이나 보상에 사용하지 않습니다. 방문자 정보나 개인별 답변을 서버로 전송하지 않습니다.

## 창간호와 제2호의 출처

출처: GenRank.com · 2026.12.27 한국어 측정분. [측정 방법](https://www.genrank.com/methodology?hl=ko)을 함께 확인하세요. 질문 페이지의 최신 주는 변경될 수 있습니다.

|주제|근거|판정|
|---|---|---|
|[루브르](https://www.genrank.com/ko-kr/q/museums-world-ko)|[Mexico News Daily가 소개한 Worth a Journey 평가](https://mexiconewsdaily.com/culture/mexicos-national-anthropology-museum-tops-list-best-100-museums-world/)|6곳의 첫 언급과 해당 평가 31위를 구분|
|[중고 명품 앱](https://www.genrank.com/ko-kr/newsroom/2026-12-27-ecommerce-secondhand-best-general)|번개장터 4주 61.4점, 첫 추천 0곳|유지|
|[해외여행](https://www.genrank.com/ko-kr/newsroom/2026-12-27-travel-countries-best-general-2)|일본 98점, 첫 추천 5곳|설문 비율 삭제|
|[블랙박스](https://www.genrank.com/ko-kr/newsroom/2026-12-27-dash-cams-offer-value-money-ko)|첫 제품 6개가 모두 다름|유지|
|[운동 센터](https://www.genrank.com/ko-kr/newsroom/2026-12-27-fitness-best-general-5)|스포애니 첫 언급 5곳|모두를 5곳으로 교체|
|[유모차](https://www.genrank.com/ko-kr/q/strollers-offer-value-money-ko)|리안 솔로 4주 답변 24건 중 13건|서비스 수와 답변 수 구분|

## 배포와 제작

worker/game.mjs가 편집용 코드입니다. scripts/package.py가 공개 가능한 파일만 명시적으로 묶고 영상과 소스를 포함하는 worker/index.js를 만듭니다. 수정할 때마다 다시 실행하세요. ES 모듈 Worker의 진입점은 worker/index.js입니다. 배포 시 함수 이름과 문자열을 이용하는 화면 코드가 보존되도록 압축과 이름 변경을 끕니다. 설정 예시는 wrangler.jsonc에 있습니다.

OpenAI Codex를 활용해 기획, 자료 대조, HTML·CSS·JavaScript, 삽화와 테스트를 작성했습니다. 영상은 고정판을 모바일 크기의 브라우저에서 직접 조작한 화면들을 편집해 자막을 붙인 무음 시연입니다. 게임 문구는 가상 편집부가 만든 연습용 예시로, 실존 매체의 제목이나 AI의 직접 인용이 아닙니다. AI 언급 및 순위는 품질, 판매량, 선호도를 입증하지 않습니다.
