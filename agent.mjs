// Node 22+. Running this file only fetches a sample and an unsigned quote.
// One optional purchase requires an approved client, pinned recipient and explicit decision.
import {pathToFileURL} from 'node:url';
const origin = 'https://korea-factory-gateway.swoonyarbor2048.chatgpt.site';
const chain = 'eip155:8453';
const usdc = '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913';
const read = (url,headers={}) => fetch(url,{credentials:'omit',redirect:'error',headers,signal:AbortSignal.timeout(75000)});
const decode = value => JSON.parse(Buffer.from(value,'base64').toString('utf8'));
export async function prepareSearch(q='hydraulic cylinder',region=''){
 const sample = await read(origin+'/v1/sample?'+new URLSearchParams({q}));
 if(!sample.ok)throw Error('Choose a single product from /v1/terms.');
 const {product,examples}=await sample.json();
 const params={q:product,scope:'direct',...(region?{region}:{})};
 const free=await read(origin+'/v1/count?'+new URLSearchParams(params));
 if(!free.ok)throw Error('Check the province in /v1/terms.');
 const {count}=await free.json();
 if(!Number.isSafeInteger(count)||count<=0)throw Error('No direct matches. Stop here.');
 const url=origin+'/v1/search?'+new URLSearchParams({...params,limit:'20'});
 const r=await read(url);
 if(r.status!==402||!r.headers.has('payment-required'))throw Error('A valid quote is unavailable.');
 const offer=decode(r.headers.get('payment-required'));
 const a=offer.accepts?.[0];
 if(offer.x402Version!==2||offer.resource?.url!==origin+'/v1/search'||offer.accepts?.length!==1||
   a?.network!==chain||a.scheme!=='exact'||a.asset?.toLowerCase()!==usdc||a.amount!=='50000'||
   !/^0x[0-9a-f]{40}$/i.test(a.payTo)||a.extra?.name!=='USD Coin'||a.extra?.version!=='2'||
   !Number.isInteger(a.maxTimeoutSeconds)||a.maxTimeoutSeconds<=0||a.maxTimeoutSeconds>300)
    throw Error('Unexpected terms. No purchase.');
 const info=Object.freeze({url,count,network:chain,priceUSDC:'0.05',payTo:a.payTo});
 let used=false;
 async function purchase({client,expectedRecipient,approve}={}){
  if(used)throw Error('This quote was already used. Never sign twice for an uncertain order.');
  if(!client||typeof approve!=='function'||expectedRecipient?.toLowerCase()!==a.payTo.toLowerCase())
    throw Error('Supply the trusted recipient, a configured x402 client and a buyer approval callback.');
  used=true;
  if(await approve(info)!==true)throw Error('Purchase declined.');
  const {encodePaymentSignatureHeader,decodePaymentResponseHeader}=await import('@x402/core/http');
  const payload=await client.createPaymentPayload(offer);
  const headers={'PAYMENT-SIGNATURE':encodePaymentSignatureHeader(payload)};
  const paid=await read(url,headers);
  if(paid.status!==200||!paid.headers.has('payment-response'))
    throw Error('Check settlement before retrying. Never create another signature for an uncertain order.');
  const receipt=decodePaymentResponseHeader(paid.headers.get('payment-response'));
  const data=await paid.json();
  if(!receipt.success||receipt.network!==chain||!receipt.transaction||data.operation!=='search'||data.environment!=='live'||!Array.isArray(data.results))
    throw Error('Inconsistent receipt. Review the order without signing again.');
  return {receipt,data};
 }
 return {info,examples,purchase};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {info,examples}=await prepareSearch(process.argv[2],process.argv[3]);
 console.log({url:info.url,directMatches:info.count,exampleScope:'nationwide',examples,priceUSDC:info.priceUSDC,chargedUSDC:'0.00'});
}
