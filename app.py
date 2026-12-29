import os

from flask import Flask, jsonify, render_template

app = Flask(__name__)
PB_BASE = os.environ.get("PB_BASE", "https://pb.kabug.fun").rstrip("/")


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/number-guess.html")
def number_guess():
    return render_template("number-guess.html", pb_base=PB_BASE)


@app.route("/health")
def health():
    return jsonify(status="ok")
