import os

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
PB_BASE = os.environ.get("PB_BASE", "https://pb.kabug.fun").rstrip("/")


def _client_ip():
    """Return the IP seen by this server (behind nginx)."""
    real_ip = (request.headers.get("X-Real-IP") or "").strip()
    if real_ip:
        return real_ip
    xff = request.headers.get("X-Forwarded-For", "")
    parts = [p.strip() for p in xff.split(",") if p.strip()]
    if parts:
        return parts[-1]
    return request.remote_addr or ""


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/number-guess.html")
def number_guess():
    return render_template("number-guess.html", pb_base=PB_BASE)


@app.route("/ip-viewer.html")
def ip_viewer():
    return render_template("ip-viewer.html")


@app.route("/ip-info")
def ip_info():
    return jsonify(
        ip=_client_ip(),
        user_agent=request.headers.get("User-Agent", ""),
        accept_language=request.headers.get("Accept-Language", ""),
        scheme=request.scheme,
        host=request.headers.get("Host", ""),
    )


@app.route("/health")
def health():
    return jsonify(status="ok")
