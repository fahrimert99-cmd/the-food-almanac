git -C /content clone -q --depth 1 https://github.com/Lightricks/LTX-2.git
rm -rf /content/ltxenv; cd /content/LTX-2 && uv venv -q --python /usr/bin/python3 --system-site-packages --seed /content/ltxenv && /content/ltxenv/bin/python -m pip install -q -e packages/ltx-core -e packages/ltx-pipelines 2>&1 | tail -5; /content/ltxenv/bin/python -c "
import torch,transformers,ltx_pipelines.a2vid_two_stage; print('torch',torch.__version__,torch.cuda.is_available(),'transformers',transformers.__version__)" && touch /content/KUR_TAMAM && echo "KUR TAMAM $(date -u +%H:%M:%S)" || echo "KUR HATA"
