"""Read-only Streamable HTTP example for the stateless Korea Factory MCP server."""
import json
from urllib.request import Request, urlopen

ENDPOINT = "https://korea-factory-gateway.swoonyarbor2048.chatgpt.site/tools"
VERSION = "2025-11-25"


def rpc(method, params, sequence=None):
    message = {"jsonrpc": "2.0", "method": method, "params": params}
    if sequence is not None:
        message["id"] = sequence
    headers = {
        "Accept": "application/json, text/event-stream",
        "Content-Type": "application/json",
    }
    if method != "initialize":
        headers["MCP-Protocol-Version"] = VERSION
    req = Request(ENDPOINT, data=json.dumps(message).encode(), headers=headers)
    with urlopen(req, timeout=25) as response:
        if sequence is None:
            if response.status != 202:
                raise RuntimeError("Notification was not acknowledged")
            return
        message = json.load(response)
    if message.get("id") != sequence or "error" in message:
        raise RuntimeError(message.get("error", "Unexpected response ID"))
    return message["result"]


if __name__ == "__main__":
    server = rpc("initialize", {
        "protocolVersion": VERSION, "capabilities": {},
        "clientInfo": {"name": "korea-factory-example", "version": "1.0.0"},
    }, 1)
    if server["protocolVersion"] != VERSION:
        raise RuntimeError("Unsupported MCP version")
    rpc("notifications/initialized", {})
    tools = rpc("tools/list", {}, 2)["tools"]
    print("Tools:", ", ".join(t["name"] for t in tools))
    result = rpc("tools/call", {
        "name": "korea_factory_count",
        "arguments": {"q": "hydraulic cylinder", "region": "Incheon,Gyeonggi"},
    }, 3)
    if result.get("isError"):
        raise RuntimeError("Count failed")
    data = json.loads(result["content"][0]["text"])
    print("Registered sites:", data["count"], "Direct matches:", data["direct"])
    sample = rpc("tools/call", {
        "name": "korea_factory_sample",
        "arguments": {"q": "한국의 유압실린더 업체 찾아줘"},
    }, 4)
    if sample.get("isError"):
        raise RuntimeError("Sample query failed")
    for site in json.loads(sample["content"][0]["text"])["examples"]:
        print(site["company"], site["district"], site["matchedText"])
