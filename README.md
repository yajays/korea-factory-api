# Korea Factory API

[한국어 안내](README.ko.md) · [Official MCP registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=korea-factory) · [Live API status](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/health)

Find hydraulic cylinder manufacturers in South Korea, compare registered factory locations and search for industrial suppliers. [View real sample records](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/sample?q=hydraulic+cylinder) or [browse 96 product groups](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/en/products). Check regional counts in English or Korean before buying a supplier list. This independent service uses 220,705 factory site registrations from the [KICOX data release](https://www.data.go.kr/data/15105482/fileData.do) dated 31 December 2025.

[Try the explorer](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/?lang=en) · [English guide](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/en) · [OpenAPI](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/openapi.json) · [Product dictionary](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/terms)

## What the results mean

| Query | All matches | Direct matches |
| --- | ---: | ---: |
| [Hydraulic cylinders, nationwide](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/count?q=hydraulic+cylinder) | 159 | 139 |
| [Hydraulic cylinders, Incheon and Gyeonggi](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/count?q=hydraulic+cylinder&region=Incheon,Gyeonggi) | 47 | 44 |
| [Hydraulic breakers, nationwide](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/count?q=hydraulic+breaker) | 56 | 50 |
| [Heat treatment, nationwide](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/count?q=heat+treatment) | 488 | 369 |

## Free sample

```sh
curl 'https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/sample?q=hydraulic+cylinder'
```

The example records for hydraulic cylinders include (주)대한유압, (주)대흥유압 and (주)세일유압 in Namdong-gu, Incheon. The sample is fixed nationwide and cannot be paged. Check the product field and verify the supplier before relying on a registration.

## First query

```sh
curl 'https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/count?q=hydraulic+cylinder&region=Incheon,Gyeonggi'
```

Expect 47 sites. Of these, 44 pass the direct filter. Use `scope=direct` to filter likely component and processing mentions. One company may have several sites. A registration cannot establish current production, ownership, quality or export capability.

Download the [examples](https://github.com/yajays/korea-factory-api/archive/refs/heads/main.zip) and run the commands from the extracted folder with Python 3 or Node.js 20+. No account, wallet or dependency installation is needed.

```sh
python3 count.py 'hydraulic cylinder' 'Incheon,Gyeonggi'
python3 count.py '유압브레이커'
node example.mjs
python3 mcp_example.py
```

## Connect an agent

Use Streamable HTTP at `https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/tools`. See [mcp.json](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/kit/mcp.json) for a client configuration example. The public MCP server is read only. Its four tools cannot make purchases.

* `korea_factory_sample` takes one product and returns up to three fixed national examples with registry IDs, factory names and product evidence.
* `korea_factory_terms` lists 96 bilingual product groups and 17 regions.
* `korea_factory_count` takes one supported product, an optional comma separated region list and an optional scope.
* `korea_factory_price_example` returns a price preview without a charge.

Try asking "How many sites in Incheon and Gyeonggi mention hydraulic cylinders? Compare all matches with direct matches and show both regions separately."

See [the Python client](mcp_example.py) for an example of initializing a stateless MCP session, listing the tools and calling the count and sample tools. It sends no payment requests.

## Optional paid HTTP requests

| GET route | USDC per request | Result |
| --- | ---: | --- |
| /v1/search | 0.05 | Names, districts, product descriptions and registry IDs |
| /v1/detail | 0.10 | A registered location and available industrial park data |
| /v1/recommend | 0.30 | Candidate ranking by reported products and record completeness |
| /v1/compare | 0.50 | Comparison of two to four distinct registry IDs |

Use [the free price preview](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/v1/quote?operation=search) or the [availability check](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/health) first. Search and recommend accept a limit of 1 to 20 and an offset. Prices apply per call. Factory records retain Korean source text.

An unsigned GET on a paid path returns HTTP 402 and PAYMENT-REQUIRED when available. A bare path shows its example query. Only after buyer authorization, use an x402 v2 client with native USDC on Base, verify the URL, network, asset, amount and recipient, and send the identical GET with PAYMENT-SIGNATURE. Check for HTTP 200 and PAYMENT-RESPONSE. Never send a direct transfer. If a signed request times out, reuse only the identical proof and request. Do not authorize a second payment for a retry.

[Hydraulic breakers](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/en/hydraulic-breakers) · [Hydraulic cylinders](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/en/hydraulic-cylinders) · [Heat treatment](https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/en/heat-treatment)


## Agent integration

With Node.js 22 or later, run `node agent.mjs "hydraulic cylinder" Incheon`. The command checks free samples and counts and validates a live quote. It never signs or sends a payment.

For an optional single purchase, install `@x402/core@2.35.0` and `@x402/evm@2.35.0` in the buyer application. Pass the buyer's existing wallet interface and a trusted recipient address from independent configuration. Confirm the exact request and recipient in the buyer application. Never paste a private key or a payment signature into a chat or log.

```js
import {x402Client} from '@x402/core/client';
import {ExactEvmScheme} from '@x402/evm/exact/client';
import {prepareSearch} from './agent.mjs';

export async function orderOnce(buyerSigner, trustedRecipient, confirmOrder) {
  const search = await prepareSearch('hydraulic cylinder', 'Incheon');
  const client = new x402Client().register('eip155:8453', new ExactEvmScheme(buyerSigner));
  return search.purchase({client, expectedRecipient:trustedRecipient, approve:confirmOrder});
}
```

The callback receives the URL, match count, network, recipient and price. Only a literal boolean `true` allows a single signature for 0.05 USDC. After any signing or delivery error, stop and reconcile the original payment. This sample never retries automatically.
