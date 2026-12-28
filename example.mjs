// Run with Node.js 20+. This example has no wallet and never authorizes a payment.
const base = "https://korea-factory-gateway.swoonyarbor2048.chatgpt.site";
const query = new URLSearchParams({q:"hydraulic cylinder",region:"Incheon,Gyeonggi"});
const get = async path => {
  const res = await fetch(base + path, {redirect:"error",signal:AbortSignal.timeout(25000)});
  if (!res.ok) throw Error(String(res.status));
  return res.json();
};
const counts = await get("/v1/count?" + query);
console.log("Registered sites", counts.count, "Direct matches", counts.direct);
const preview = await get("/v1/quote?operation=search");
console.log("Optional search price in USDC", preview.examplePriceUSDC);

