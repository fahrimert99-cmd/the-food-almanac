until [ -f /content/KUR_TAMAM ] && [ -f /content/MODEL_TAMAM ]; do sleep 1; done
LTX=2.5 /content/ltxenv/bin/python /content/is/y/video_sunucu.py
