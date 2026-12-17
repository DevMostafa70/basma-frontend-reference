from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os

os.chdir(Path(__file__).resolve().parent)

class ReadOnlyHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        super().end_headers()

    def guess_type(self,path):
        mime=super().guess_type(path)
        if mime in ('text/html','text/css','text/javascript','application/javascript'):
            return mime+'; charset=utf-8'
        return mime

    def do_POST(self):self.send_error(405,'Read-only mirror: submissions disabled')
    def do_PUT(self):self.send_error(405,'Read-only mirror: uploads disabled')
    def do_DELETE(self):self.send_error(405,'Read-only mirror: deletions disabled')

if __name__=='__main__':
    print('BASMA read-only reference: http://localhost:8000/',flush=True)
    ThreadingHTTPServer(('127.0.0.1',8000),ReadOnlyHandler).serve_forever()
