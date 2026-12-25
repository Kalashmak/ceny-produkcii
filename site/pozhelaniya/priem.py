#!/usr/bin/env python3
"""Приём пожеланий из программы «Цены на продукцию».

Слушает только 127.0.0.1, наружу его выпускает nginx одним адресом /ceny/pozhelaniya. Умеет только принимать:
прочитать пожелания через интернет нельзя, их читают на сервере командой ceny-pozhelaniya.
Код программы открыт, поэтому адрес известен всем: отсюда ограничения на размер, частоту и общий объём.
Хранение: по строке JSON на каждое полученное состояние пожелания, последняя строка с тем же id главнее.
"""
import json, os, re, sys, threading, time
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

DIR = os.environ.get('STATE_DIRECTORY', '/var/lib/ceny-pozhelaniya')
FILE = os.path.join(DIR, 'pozhelaniya.jsonl')
MAX_BODY, MAX_ITEMS, MAX_FILE = 64 * 1024, 50, 20 * 1024 * 1024
PER_IP, PER_DAY = 20, 2000          # запросов в минуту с адреса и записей в сутки всего
ID = re.compile(r'^[a-z0-9]{4,40}$')
lock, hits, day = threading.Lock(), {}, [0, 0]


def clean(v, n):
    v = v if isinstance(v, str) else ''
    return ''.join(c for c in v if c in '\n\t' or ord(c) >= 32)[:n].strip()


def allowed(ip):
    now = time.time()
    with lock:
        if len(hits) > 5000:
            hits.clear()
        l = [t for t in hits.get(ip, []) if now - t < 60]
        ok = len(l) < PER_IP
        if ok:
            l.append(now)
        hits[ip] = l
        return ok


def store(client, items):
    got, lines = [], []
    now = datetime.now(timezone.utc).isoformat(timespec='seconds')
    for x in items:
        if not isinstance(x, dict) or not ID.match(str(x.get('id', ''))):
            continue
        r = {'id': x['id'], 'client': client, 'got': now, 'at': clean(x.get('at'), 40), 'by': clean(x.get('by'), 60)}
        if x.get('del'):
            r['del'] = True
        else:
            r.update(kind='bug' if x.get('kind') == 'bug' else 'wish', text=clean(x.get('text'), 4000), where=clean(x.get('where'), 200),
                     ver=x['ver'] if isinstance(x.get('ver'), int) else 0, done=bool(x.get('done')))
            if not r['text']:
                continue
        got.append(x['id'])
        lines.append(json.dumps(r, ensure_ascii=False))
    with lock:
        today = int(time.time() // 86400)
        if day[0] != today:
            day[:] = [today, 0]
        if day[1] + len(lines) > PER_DAY or (os.path.exists(FILE) and os.path.getsize(FILE) > MAX_FILE):
            return None
        day[1] += len(lines)
        if lines:
            with open(FILE, 'a', encoding='utf8') as f:
                f.write('\n'.join(lines) + '\n')
                f.flush()
                os.fsync(f.fileno())
    return got


class H(BaseHTTPRequestHandler):
    server_version, sys_version, timeout = 'priem', '', 15

    def log_message(self, *a):
        pass

    def out(self, code, data):
        b = json.dumps(data).encode()
        self.send_response(code)
        # настольная программа открыта с диска, у неё нет своего адреса, поэтому разрешены все источники
        for k, v in (('Content-Type', 'application/json'), ('Content-Length', str(len(b))), ('Access-Control-Allow-Origin', '*'), ('Cache-Control', 'no-store'), ('Connection', 'close')):
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        self.out(405, {'ok': False})

    def do_POST(self):
        try:
            n = int(self.headers.get('Content-Length') or 0)
        except ValueError:
            n = 0
        if not 0 < n <= MAX_BODY:
            return self.out(413, {'ok': False})
        if not allowed(self.headers.get('X-Real-IP') or self.client_address[0]):
            return self.out(429, {'ok': False})
        try:
            d = json.loads(self.rfile.read(n).decode('utf8'))
            items = d['wishes']
            client = str(d.get('client', ''))
            assert isinstance(items, list) and ID.match(client)
        except Exception:
            return self.out(400, {'ok': False})
        got = store(client, items[:MAX_ITEMS])
        self.out(503 if got is None else 200, {'ok': got is not None, 'ids': got or []})


if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 10021), H).serve_forever()
