"""Run with Python 3. Sends a single free registry count request."""
import json
import sys
from urllib.parse import urlencode
from urllib.request import urlopen

base = "https://korea-factory-gateway.swoonyarbor2048.chatgpt.site"
query = {"q": sys.argv[1] if len(sys.argv) > 1 else "hydraulic cylinder"}
if len(sys.argv) > 2:
    query["region"] = sys.argv[2]
with urlopen(base + "/v1/count?" + urlencode(query), timeout=20) as response:
    result = json.load(response)
print(result["count"], "matching sites")
for row in result["breakdown"]:
    if row["count"]:
        print(row["en"], row["ko"], row["count"])

