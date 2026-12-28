# 한국 등록공장 검색 API

[무료 검색 화면](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/) · [영문 안내](README.md) · [지원 품목과 지역](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/terms) · [OpenAPI](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/openapi.json)

[한국산업단지공단의 2025년 12월 31일 기준 공장등록 자료](https://www.data.go.kr/data/15105482/fileData.do) 220,705건을 바탕으로 96개 품목군의 등록공장 수를 지역별로 조회합니다. 한 회사가 여러 공장을 운영하면 공장별로 집계됩니다. 현재 가동 여부와 실제 생산 능력은 별도 확인이 필요합니다.

## 무료 조회

예제 폴더에서 Python 3 또는 Node.js 20 이상을 사용해 실행할 수 있습니다. 예제에는 지갑 연결이나 자동 결제 기능이 없습니다.

```sh
python3 count.py '유압실린더' '인천,경기'
python3 count.py '유압브레이커'
python3 mcp_example.py
node example.mjs
```

인천·경기 유압실린더 검색 결과는 총 47곳입니다. 부품이나 가공 관련 표현이 포함된 결과를 추정해 제외하는 `scope=direct`를 적용하면 44곳이 남습니다. 이 분류만으로 완제품 생산 여부를 확정할 수는 없습니다.

## AI 에이전트 연결

MCP의 Streamable HTTP 연결 주소는 `https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/tools`입니다. [설정 예시](mcp.json)를 참고하세요. 무료로 품목과 지역, 등록 건수, 요금을 확인할 수 있습니다.

> 인천과 경기에 등록된 유압실린더 관련 공장이 몇 곳인지 지역별로 보여줘. 전체 검색과 직접 관련 품목 필터를 비교해 줘.

## 유료 상세 조회

공장 명단은 건당 0.05 USDC, 개별 공장 상세는 0.10 USDC, 후보 추천은 0.30 USDC, 2~4개 공장 비교는 0.50 USDC입니다. 명단과 추천은 한 요청에 최대 20개 공장을 반환합니다. 무료 MCP 도구는 결제할 수 없습니다.

유료 HTTP 요청은 Base 네트워크의 USDC와 x402 v2를 지원하는 결제 클라이언트가 필요합니다. [무료 요금 확인](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/quote?operation=search)과 결제 조건을 검토한 뒤 승인하세요. 수취 주소로 직접 송금하지 마세요.
