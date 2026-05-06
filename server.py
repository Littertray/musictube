import json
import os
import re
import urllib.request
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import parse_qs, quote, urlparse

USER_AGENT = (
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
    'AppleWebKit/537.36 (KHTML, like Gecko) '
    'Chrome/125.0.0.0 Safari/537.36'
)


def get_nested(data, *keys):
    for key in keys:
        if not isinstance(data, dict):
            return None
        data = data.get(key)
    return data


def search_youtube(query):
    query_string = quote(query, safe='')
    url = f'https://www.youtube.com/results?search_query={query_string}&hl=de&gl=DE'
    request = urllib.request.Request(
        url,
        headers={
            'User-Agent': USER_AGENT,
            'Accept-Language': 'de-DE,de;q=0.9,en-US;q=0.8,en;q=0.7',
        },
    )

    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            html = response.read().decode('utf-8', errors='ignore')
    except Exception:
        return []

    def extract_json(text, start_token):
        start = text.find(start_token)
        if start == -1:
            return None
        start = text.find('{', start)
        if start == -1:
            return None

        depth = 0
        in_string = False
        escaping = False
        for i in range(start, len(text)):
            char = text[i]
            if in_string:
                if escaping:
                    escaping = False
                elif char == '\\':
                    escaping = True
                elif char == '"':
                    in_string = False
            else:
                if char == '"':
                    in_string = True
                elif char == '{':
                    depth += 1
                elif char == '}':
                    depth -= 1
                    if depth == 0:
                        return text[start:i + 1]
        return None

    json_text = None
    for token in [
        'window["ytInitialData"] =',
        'window["ytInitialData"]=',
        'var ytInitialData =',
        'var ytInitialData=',
    ]:
        json_text = extract_json(html, token)
        if json_text:
            break

    if not json_text:
        return []

    try:
        data = json.loads(json_text)
    except json.JSONDecodeError:
        return []

    section_contents = get_nested(
        data,
        'contents',
        'twoColumnSearchResultsRenderer',
        'primaryContents',
        'sectionListRenderer',
        'contents',
    )
    if not isinstance(section_contents, list):
        return []

    results = []
    for section in section_contents:
        items = get_nested(section, 'itemSectionRenderer', 'contents')
        if not isinstance(items, list):
            continue

        for item in items:
            video = item.get('videoRenderer')
            if not video:
                continue

            video_id = video.get('videoId')
            if not video_id:
                continue

            title_runs = get_nested(video, 'title', 'runs') or []
            title = ''.join(part.get('text', '') for part in title_runs)

            channel_runs = get_nested(video, 'ownerText', 'runs') or []
            channel = ''.join(part.get('text', '') for part in channel_runs)

            duration = get_nested(video, 'lengthText', 'simpleText') or ''

            if title:
                results.append(
                    {
                        'videoId': video_id,
                        'title': title,
                        'channel': channel,
                        'duration': duration,
                    }
                )

    return results[:20]


class Handler(SimpleHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors_headers()
        self.end_headers()

    def _send_cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == '/search':
            params = parse_qs(parsed.query)
            query = params.get('q', ['musik'])[0]
            results = search_youtube(query)
            body = json.dumps({'query': query, 'results': results}, ensure_ascii=False).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self._send_cors_headers()
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def log_message(self, format, *args):
        pass  # silence request logs in production


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8000))
    server_address = ('', port)
    httpd = HTTPServer(server_address, Handler)
    print(f'Server running on port {port}')
    httpd.serve_forever()
