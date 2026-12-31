#!/bin/bash
# kokoro_kur.sh KLASOR : Kokoro sesi icin Python 3.12 ortami (surumler kokoro_kilit.txt ile kilitli). Sonra: KLASOR/bin/python seslendir.py --proje SLUG
set -e; D=${1:-$HOME/belgesel_kokoro}; K="$(cd "$(dirname "$0")/.." && pwd)/kokoro_kilit.txt"; which uv >/dev/null || pip install -q uv
[ -d "$D" ] || uv venv -q --python 3.12 "$D"
uv pip install -q --python "$D/bin/python" -c "$K" torch==2.15.0 kokoro soundfile numpy "https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl"
echo "tamam: $D/bin/python"
