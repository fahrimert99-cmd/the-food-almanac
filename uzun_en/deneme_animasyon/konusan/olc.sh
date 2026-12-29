cd /content && git clone -q --depth 1 https://github.com/joonson/syncnet_python.git && cd syncnet_python && mkdir -p data detectors/s3fd/weights && pip install -q python_speech_features 2>&1 | tail -1; python3 - <<'P'
from huggingface_hub import hf_hub_download as h; import shutil
shutil.copy(h('ByteDance/LatentSync-1.6','auxiliary/syncnet_v2.model'),'data/syncnet_v2.model'); shutil.copy(h('ByteDance/LatentSync-1.6','auxiliary/sfd_face.pth'),'detectors/s3fd/weights/sfd_face.pth')
P
python3 /content/y/esleme.py
