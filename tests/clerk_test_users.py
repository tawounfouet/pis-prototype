"""Creates (or reuses) two Clerk dev test users; prints backend isolation checks; writes UI sign-in tickets to /tmp."""
import os, json, sys, urllib.request, urllib.error, urllib.parse


def _dev_secret(name="CLERK_SECRET_KEY"):
    if os.environ.get(name):
        return os.environ[name]
    for path in ("/app/backend/.env", "/app/.env"):
        if os.path.exists(path):
            for line in open(path):
                if line.startswith(name + "="):
                    return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit(name + " is not set: clerk_init has not reached the preview")


SK = _dev_secret()
API = [l.split("=", 1)[1].strip() for l in open("/app/frontend/.env") if l.startswith("REACT_APP_BACKEND_URL=")][0]


def bapi(path, body=None, method="POST"):
    req = urllib.request.Request("https://api.clerk.com/v1" + path, data=json.dumps(body).encode() if body is not None else None, method=method,
                                 headers={"Authorization": "Bearer " + SK, "Content-Type": "application/json", "User-Agent": "emergent-test"})
    return json.load(urllib.request.urlopen(req))


def get_user(email, first, last):
    found = bapi("/users?email_address=" + urllib.parse.quote(email), method="GET")
    if found:
        return found[0]
    return bapi("/users", {"email_address": [email], "password": "Test-pass-12345!", "skip_password_checks": True, "first_name": first, "last_name": last})


def token(user):
    session = bapi("/sessions", {"user_id": user["id"]})
    return bapi(f"/sessions/{session['id']}/tokens", {"expires_in_seconds": 600})["jwt"]


def call(method, tok=None, body=None):
    req = urllib.request.Request(API + "/api/me/data", data=json.dumps(body).encode() if body is not None else None, method=method,
                                 headers={"Content-Type": "application/json", "User-Agent": "emergent-test", **({"Authorization": "Bearer " + tok} if tok else {})})
    try:
        res = urllib.request.urlopen(req)
        return res.status, json.load(res)
    except urllib.error.HTTPError as e:
        return e.code, None


USERS = {"a": ("alice+clerk_test@example.com", "Alice", "Martin"), "b": ("bruno+clerk_test@example.com", "Bruno", "Petit")}
users = {k: get_user(*v) for k, v in USERS.items()}

if "tickets" in sys.argv:
    for k, u in users.items():
        open(f"/tmp/clerk_ticket_{k}", "w").write(bapi("/sign_in_tokens", {"user_id": u["id"], "expires_in_seconds": 600})["token"])
    print("tickets written")

if "api" in sys.argv:
    ta, tb = token(users["a"]), token(users["b"])
    state = lambda name: {"profile": {"firstName": name}, "context": "Personnel", "refs": {}, "events": [{"id": "e1", "title": "secret de " + name}]}
    print("no token:", call("GET")[0])
    sa, da = call("GET", ta)
    va = da["version"]
    print("A get:", sa, "version", va)
    print("A put:", call("PUT", ta, {"data": state("Alice"), "base_version": va}))
    print("A stale put (expect 409):", call("PUT", ta, {"data": state("Alice"), "base_version": va})[0])
    sb, db_ = call("GET", tb)
    print("B sees A's data:", "Alice" in json.dumps(db_))
    print("A reads back:", call("GET", ta)[1]["data"]["events"][0]["title"])
    print("extra field (expect 422):", call("PUT", ta, {"data": {**state("Alice"), "hack": 1}, "base_version": va + 1})[0])
    print("user_id in body ignored/forbidden (expect 422):", call("PUT", tb, {"data": state("Bruno"), "base_version": db_["version"], "user_id": users["a"]["id"]})[0])
