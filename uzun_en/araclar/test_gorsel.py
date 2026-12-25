#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Görsel kaynaklarının arıza davranışı (ağa çıkmaz)."""
import io, json, os, sys, tempfile, unittest, urllib.error
from unittest.mock import patch

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cloudflare_gorsel as CF  # noqa: E402
import gorsel as G  # noqa: E402
import hf_gorsel as HF  # noqa: E402
from PIL import Image  # noqa: E402

ORTAM = {"CLOUDFLARE_ACCOUNT_ID": "a" * 32, "CLOUDFLARE_API_TOKEN": "t" * 40,
         "CLOUDFLARE_ACCOUNT_ID_2": "b" * 32, "CLOUDFLARE_API_TOKEN_2": "u" * 40}


@patch.dict(os.environ, ORTAM)
class TestCloudflare(unittest.TestCase):
    def setUp(self):
        CF._KAPALI.clear()
        CF._ASILI.clear()
        self.cikti = os.path.join(tempfile.mkdtemp(), "x.jpg")

    def test_takilan_cloudflare_kapanir(self):
        with patch("urllib.request.urlopen", side_effect=TimeoutError("timed out")) as u:
            for _ in range(CF.ASILI_SINIR):
                self.assertFalse(CF.tukendi())
                self.assertIsNone(CF.uret("p", self.cikti))
            self.assertTrue(CF.tukendi())                       # acil yedek kapısına zamanında gelinir
            n = u.call_count
            CF.uret("p", self.cikti)
            self.assertEqual(u.call_count, n)                   # kapalı kaynağa bir daha beklenmez

    def test_gecici_sunucu_hatasi_kapatmaz(self):
        def hata(*_a, **_k):
            raise urllib.error.HTTPError("u", 500, "x", {}, io.BytesIO(b"internal"))
        with patch("urllib.request.urlopen", side_effect=hata):
            for _ in range(CF.ASILI_SINIR + 2):
                CF.uret("p", self.cikti)
        self.assertFalse(CF.tukendi())


def _resim():
    b = io.BytesIO()
    im = Image.new("RGB", (1344, 768), "white")
    im.paste("black", (0, 0, 600, 768))
    im.save(b, "JPEG")
    return b.getvalue()


class SahteSayfa:
    """Hugging Face sayfasının düz HTTP arayüzü: istek al, olay akışı döndür, dosya ver."""

    def __init__(self, hak=300, istekte_en_cok=99):
        self.hak, self.en_cok, self.istekler, self.bekleyen = hak, istekte_en_cok, [], None

    def __call__(self, url, veri=None, timeout=60):
        if url.endswith("whoami-v2"):
            return io.BytesIO(b'{"name": "biri"}')
        if url.endswith("/runtime"):
            return io.BytesIO(b'{"stage": "RUNNING"}')
        if "/api/spaces/" in url:
            return io.BytesIO(b'{"host": "https://biri-almanac-gorsel.hf.space"}')
        if veri is not None:
            isler, sure = json.loads(veri["data"][0]), veri["data"][1]
            self.istekler.append((len(isler), sure))
            if sure * 1.5 > self.hak:
                self.bekleyen = "event: error\ndata: null\n"     # gerçek sayfanın ret yanıtı (25 Aralık 2026)
            else:
                self.hak -= 1.45 * len(isler) + 3
                d = [{"orig_name": f"{i['id']}.jpg", "url": "https://biri-almanac-gorsel.hf.space/x"} for i in isler[:self.en_cok]]
                self.bekleyen = "event: heartbeat\ndata: null\n\nevent: complete\ndata: " + json.dumps([d, {}]) + "\n"
            return io.BytesIO(b'{"event_id": "1"}')
        return io.BytesIO(self.bekleyen.encode() if "/call/render/" in url else _resim())


class TestHuggingFace(unittest.TestCase):
    def setUp(self):
        HF._durum.update(kapali="", sayfa=None)
        G._KAPALI.clear()
        self.klasor = tempfile.mkdtemp()
        self.ortam = patch.dict(os.environ, {"HF_TOKEN": "hf_x"}, clear=True)
        self.ortam.start()
        self.addCleanup(self.ortam.stop)

    def uret(self, sayfa, n):
        with patch.object(HF, "_ac", sayfa):
            return HF.toplu([(i, "tarif", 1344, 768, 0) for i in range(n)], self.klasor)

    def test_anahtar_yoksa_aga_cikilmaz(self):
        os.environ.pop("HF_TOKEN")
        with patch.object(HF, "_ac", side_effect=AssertionError):
            self.assertEqual(HF.toplu([("1", "t", 1344, 768, 0)], self.klasor), {})

    def test_bir_video_tek_istekte(self):
        s = SahteSayfa()
        self.assertEqual(len(self.uret(s, 54)), 54)
        self.assertEqual(len(s.istekler), 1)
        self.assertLessEqual(s.istekler[0][1], HF.EN_COK)

    def test_yarim_kalan_liste_tamamlanir(self):
        self.assertEqual(len(self.uret(SahteSayfa(istekte_en_cok=6), 10)), 10)

    def test_kalan_hakka_sigan_kadar_uretilir(self):
        s = SahteSayfa(hak=63)
        self.assertGreater(len(self.uret(s, 54)), 12)
        self.assertTrue(HF.tukendi())                            # hak bitti: bu çalıştırmada bir daha denenmez

    def test_gunluk_hak_uc_videoya_yeter(self):
        s, n = SahteSayfa(hak=300), 0
        for _ in range(3):
            HF._durum.update(kapali="")
            n += len(self.uret(s, 54))
        self.assertGreaterEqual(n, 3 * 54 * 0.95)

    def test_hata_hatti_durdurmaz(self):
        with patch.object(HF, "_ac", side_effect=TimeoutError("timed out")):
            self.assertEqual(HF.toplu([("1", "t", 1344, 768, 0)], self.klasor), {})
        self.assertTrue(HF.tukendi())

    def test_anahtar_baska_adrese_gitmez(self):
        with patch("urllib.request.urlopen", side_effect=AssertionError):
            for u in ("https://ornek.com/x", "https://huggingface.co.ornek.com/x", "http://huggingface.co/x"):
                self.assertRaises(RuntimeError, HF._ac, u)

    def hepsi(self, sayfa):
        proje = {"sahneler": [{"id": i, "gorsel": f"elma {i}"} for i in (1, 2, 3)], "kapak": {"gorsel": "armut"}}
        durum = os.path.join(self.klasor, "durum.json")
        os.environ["GORSEL_DURUM"] = durum
        with patch.object(G.O, "proje_dir", lambda _s: self.klasor), patch.object(HF, "_ac", sayfa), \
                patch.object(G, "_pollinations", return_value=None), patch.object(G.time, "sleep"):
            eksik = G.hepsi("x", proje)
            G.kaynak_durumu()
        kayit = G.O.json_oku(os.path.join(self.klasor, "images", "uretim.json")) if not eksik else {}
        return eksik, {k: v["kaynak"] for k, v in kayit.items()}, G.O.json_oku(durum)["kota_bitti"]

    def test_hat_kalanlari_hugging_face_ten_alir(self):
        eksik, kaynak, kota = self.hepsi(SahteSayfa())
        self.assertEqual((eksik, kota), ([], False))
        self.assertEqual(set(kaynak), {"1", "2", "3", "kapak"})
        self.assertTrue(all(G.puan(v) >= 90 for v in kaynak.values()))
        self.assertEqual(sorted(os.listdir(os.path.join(self.klasor, "images"))),
                         ["01.jpg", "02.jpg", "03.jpg", "kapak.jpg", "uretim.json"])

    def test_iki_hak_da_bitince_eskisi_gibi_beklenir(self):
        eksik, _, kota = self.hepsi(SahteSayfa(hak=0))
        self.assertEqual((len(eksik), kota), (4, True))


if __name__ == "__main__":
    unittest.main()
