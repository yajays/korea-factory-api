# 한국 등록공장 검색 API

[무료 검색 화면](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/) · [영문 안내](README.md) · [지원 품목과 지역](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/terms) · [OpenAPI](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/openapi.json)

[한국산업단지공단의 2025년 12월 31일 기준 공장등록 자료](https://www.data.go.kr/data/15105482/fileData.do) 220,705건을 바탕으로 96개 품목군의 등록공장 수를 지역별로 조회합니다. 한 회사가 여러 공장을 운영하면 공장별로 집계됩니다. 현재 가동 여부와 실제 생산 능력은 별도 확인이 필요합니다.

## 한국 유압실린더 제조업체 찾기

[무료 공장 샘플](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/sample?q=hydraulic+cylinder)에서 등록공장명과 시군구, 생산품 원문을 확인하세요. [96개 품목 안내](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/en/products)에는 각 품목별로 전국 고정 예시를 최대 3곳까지 제공합니다. 샘플은 지역 선택에 따라 바뀌지 않습니다. 유료 목록은 별도 요청으로 한 번에 최대 20곳을 조회합니다.

## HS 코드별 한국 수출입 분석

[HS 841221 무료 조회](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/trade?hs=841221)에서 지원 보고서와 가격을 확인할 수 있습니다. 다른 품목은 앞자리 0을 포함해 HS 코드 6자리를 입력하세요. 보고서별로 구매 승인이 필요합니다.

| 보고서 | HS 841221 분석 예시 | 건당 USDC |
| --- | --- | ---: |
| [수출입 성수기](https://quaylane.swoonyarbor2048.chatgpt.site/services/korea-seasonality) | 2023~2025년 평균으로 8월 수입액이 연간 수입액의 9.78%를 차지했습니다. | 0.01 |
| [수출 증가·감소 시장](https://quaylane.swoonyarbor2048.chatgpt.site/services/korea-destinations) | 2026년 1~7월 영국 수출액이 전년 동기보다 4,748,141달러 증가했습니다. | 0.02 |
| [원산지별 수입 단가](https://quaylane.swoonyarbor2048.chatgpt.site/services/korea-unitvalues) | 2026년 1~7월 수입액과 중량이 모두 양수인 원산지 42곳의 가중평균은 kg당 8.40달러였습니다. | 0.03 |

2026년 7월까지의 [관세청 국가별 수출입 통계](https://www.data.go.kr/data/15100475/openapi.do)를 사용합니다. kg당 수입액은 제품 구성에 따라 달라질 수 있습니다. 실제 구매 단가는 공급사에 확인하세요.

MCP에서 `korea_trade_coverage`에 `{"hs":"841221"}`을 입력하면 결제 없이 지원 범위를 확인할 수 있습니다.

## 무료 조회

예제 폴더에서 Python 3 또는 Node.js 20 이상을 사용해 실행할 수 있습니다. 아래 명령은 결제나 지갑 연결 없이 실행됩니다.

```sh
python3 count.py '유압실린더' '인천,경기'
python3 count.py '유압브레이커'
python3 mcp_example.py
node example.mjs
```

인천·경기 유압실린더 검색 결과는 총 47곳입니다. 부품이나 가공 관련 표현이 포함된 결과를 추정해 제외하는 `scope=direct`를 적용하면 44곳이 남습니다. 이 분류만으로 완제품 생산 여부를 확정할 수는 없습니다.

## AI 에이전트 연결

MCP의 Streamable HTTP 연결 주소는 `https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/tools`입니다. [설정 예시](mcp.json)를 참고하세요. 무료로 공장 예시와 품목, 지역, 등록 건수, 요금을 확인할 수 있습니다.

> 인천과 경기에 등록된 유압실린더 관련 공장이 몇 곳인지 지역별로 보여줘. 전체 검색과 직접 관련 품목 필터를 비교해 줘.

## 유료 상세 조회

공장 명단은 건당 0.04 USDC, 개별 공장 상세는 0.05 USDC, 후보 추천은 0.30 USDC, 2~4개 공장 비교는 0.50 USDC입니다. 명단과 추천은 한 요청에 최대 20개 공장을 반환합니다. 무료 MCP 도구는 결제할 수 없습니다.

유료 HTTP 요청은 Base 네트워크의 USDC와 x402 v2를 지원하는 결제 클라이언트가 필요합니다. [무료 요금 확인](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/quote?operation=search)과 결제 조건을 검토한 뒤 승인하세요. 수취 주소로 직접 송금하지 마세요.

## 외부 AI의 건별 결제 연동

Node.js 22 이상에서 `node agent.mjs "hydraulic cylinder" Incheon`을 실행하면 무료 표본과 지역별 건수, 실제 결제 조건을 조회합니다. 이 명령으로 결제되지 않습니다. [영문 연동 예시](README.md#agent-integration)의 구매 함수는 구매자 측 지갑과 사전에 확인한 수취 주소, 건별 승인 절차를 별도로 연결해야만 작동합니다. 결과가 불명확하면 추가 서명 없이 먼저 기존 거래를 확인하세요.
