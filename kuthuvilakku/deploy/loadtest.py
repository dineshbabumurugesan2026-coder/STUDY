# Load test: python3 loadtest.py [seconds] [concurrent clients]. Run against a test copy with rate limits raised,
# because every request comes from one IP. Mix: 70% catalogue, 25% cart pricing, 5% real orders.
import http.client, json, random, threading, time, uuid, sys
HOST, PORT = "localhost", 8080
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 30
WORKERS = int(sys.argv[2]) if len(sys.argv) > 2 else 50
c = http.client.HTTPConnection(HOST, PORT); c.request("GET", "/api/v1/products")
sizes = [s["id"] for p in json.loads(c.getresponse().read())["products"] for s in p["sizes"]]
lat = {"catalog": [], "preview": [], "order": []}; errs = {}; lock = threading.Lock()
stop = time.time() + DUR
def worker():
    conn = http.client.HTTPConnection(HOST, PORT, timeout=10)
    while time.time() < stop:
        r = random.random()
        lines = [{"sizeId": random.choice(sizes), "quantity": random.randint(1, 12)} for _ in range(random.randint(1, 3))]
        if r < 0.70: kind, m, path, body, h = "catalog", "GET", "/api/v1/products", None, {}
        elif r < 0.95: kind, m, path, body, h = "preview", "POST", "/api/v1/orders/preview", json.dumps({"lines": lines}), {"Content-Type": "application/json"}
        else:
            kind, m, path = "order", "POST", "/api/v1/orders"
            body = json.dumps({"name": "Load Test", "phone": "98765" + str(random.randint(10000, 99999)), "city": "Madurai",
                               "address": "1 Test Street, Madurai", "pincode": "625001", "lines": lines})
            h = {"Content-Type": "application/json", "Idempotency-Key": str(uuid.uuid4())}
        t = time.perf_counter()
        try:
            conn.request(m, path, body=body, headers=h); resp = conn.getresponse(); resp.read(); code = resp.status
        except Exception as e:
            code = type(e).__name__; conn = http.client.HTTPConnection(HOST, PORT, timeout=10)
        d = (time.perf_counter() - t) * 1000
        with lock:
            lat[kind].append(d)
            if code not in (200, 201): errs[code] = errs.get(code, 0) + 1
ts = [threading.Thread(target=worker) for _ in range(WORKERS)]; t0 = time.time()
[t.start() for t in ts]; [t.join() for t in ts]; el = time.time() - t0
tot = sum(len(v) for v in lat.values())
print(f"{WORKERS} concurrent clients, {el:.0f}s: {tot} requests, {tot/el:.0f} req/s, errors={errs}")
for k, v in lat.items():
    v.sort(); n = len(v)
    if n: print(f"  {k:8s} n={n:6d}  p50={v[n//2]:6.1f}ms  p95={v[int(n*.95)]:6.1f}ms  p99={v[int(n*.99)]:6.1f}ms")
