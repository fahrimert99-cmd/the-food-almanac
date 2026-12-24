#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Görsel kaynaklarının arıza davranışı (ağa çıkmaz)."""
import io, os, sys, tempfile, unittest, urllib.error
from unittest.mock import patch

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cloudflare_gorsel as CF  # noqa: E402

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


if __name__ == "__main__":
    unittest.main()
