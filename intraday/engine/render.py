"""Render the report dict into one self-contained interactive HTML page (no external assets)."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def render(report):
    with open(os.path.join(HERE, "template.html")) as f:
        tpl = f.read()
    data = json.dumps(report, ensure_ascii=False, default=str).replace("</", "<\\/")
    return (tpl.replace("__DATE__", report["date"])
               .replace("__DATA__", data))
