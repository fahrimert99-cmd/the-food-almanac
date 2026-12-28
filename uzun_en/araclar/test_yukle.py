# -*- coding: utf-8 -*-
"""yukle.degistir_istegi: yayınlanmamış videoyu silmeden yenisiyle değiştirme (sahte YouTube ile)."""
import datetime as dt, json, os, sys, tempfile, unittest
from unittest.mock import patch

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak as O  # noqa: E402
import plan  # noqa: E402
import yukle  # noqa: E402

SIMDI = dt.datetime(2026, 12, 28, 11, 0, tzinfo=dt.timezone.utc)
SLOT = "2027-01-05T14:00:00Z"


class Istek:
    def __init__(self, sonuc):
        self.sonuc = sonuc

    def execute(self):
        return self.sonuc


class SahteYT:
    """videos().list/update; delete yok: çağrılırsa test AttributeError ile düşer."""
    def __init__(self, durum="private", zaman_kalkar=True, gec=0):
        self.gec, self.eski = gec, None      # gec: güncellemeden sonra kaç okumada eski durum görünür
        self.v = {"status": {"privacyStatus": durum, "publishAt": SLOT, "embeddable": True},
                  "snippet": {"title": "Creatine?", "description": "d", "categoryId": "27"}}
        self.zaman_kalkar, self.guncelleme = zaman_kalkar, []

    def videos(self):
        return self

    def list(self, part, id):
        if self.eski and self.gec > 0:
            self.gec -= 1
            return Istek({"items": [{**self.v, "status": self.eski}]})
        return Istek({"items": [json.loads(json.dumps(self.v))]})

    def update(self, part, body):
        self.guncelleme.append(part)
        if part == "status":
            eski, self.eski = self.v["status"].get("publishAt"), dict(self.v["status"])
            self.v["status"] = dict(body["status"])
            if not self.zaman_kalkar:
                self.v["status"]["publishAt"] = eski
        else:
            self.v["snippet"].update(body["snippet"])
        return Istek({})


class Degistir(unittest.TestCase):
    def setUp(self):
        self.kok = tempfile.mkdtemp()
        self.pdir = os.path.join(self.kok, "projeler", "kreatin")
        O.json_yaz(os.path.join(self.pdir, "yayin.json"), {"video_id": "ESKI", "slot": SLOT})
        O.json_yaz(os.path.join(self.kok, "calistir.json"), {"tetik": 1, "degistir": ["kreatin"]})
        self.durum = {"aktif": "tiroid", "videolar": {"kreatin": {"slot": SLOT, "asama": "yuklendi"},
                                                       "tiroid": {"slot": "2027-04-07T14:00:00Z", "asama": "varlik"}}}
        for y in (patch.object(O, "KOK", self.kok), patch.object(O, "proje_dir", lambda s: os.path.join(self.kok, "projeler", s)),
                  patch.object(O, "durum", lambda: self.durum), patch.object(O, "durum_yaz", lambda d: None),
                  patch.object(yukle, "listeden_cikar", lambda yt, vid: None), patch.object(yukle.time, "sleep", lambda sn: None)):
            y.start()
            self.addCleanup(y.stop)

    def istek(self):
        return O.json_oku(os.path.join(self.kok, "calistir.json"), {}).get("degistir")

    def test_eski_gizli_kalir_yeni_ayni_slota_hazirlanir(self):
        yt = SahteYT()
        yukle.degistir_istegi(yt, SIMDI)
        self.assertEqual(yt.v["status"]["privacyStatus"], "private")
        self.assertNotIn("publishAt", yt.v["status"])
        self.assertEqual(yt.v["snippet"]["title"], "OLD VERSION - Creatine?")
        self.assertFalse(os.path.exists(os.path.join(self.pdir, "yayin.json")))
        self.assertEqual(O.json_oku(os.path.join(self.pdir, "eski_yayin.json"))["video_id"], "ESKI")
        self.assertEqual((self.durum["aktif"], self.durum["sonraki"]), ("kreatin", "tiroid"))
        self.assertEqual(self.durum["videolar"]["kreatin"], {"slot": SLOT, "asama": "render"})
        self.assertIsNone(self.istek())
        # yeni sürüm yüklenince yarım kalan proje kaldığı yerden sürer
        with patch.object(sys, "argv", ["plan.py", "--asama-yaz", "kreatin", "yuklendi"]):
            plan.main()
        self.assertEqual(self.durum["aktif"], "tiroid")
        self.assertNotIn("sonraki", self.durum)

    def test_zamanlama_kalkmazsa_hicbir_sey_degismez(self):
        yukle.degistir_istegi(SahteYT(zaman_kalkar=False), SIMDI)
        self.assertTrue(os.path.exists(os.path.join(self.pdir, "yayin.json")))
        self.assertEqual(self.durum["aktif"], "tiroid")
        self.assertEqual(self.istek(), ["kreatin"])

    def test_youtube_gec_gosterirse_beklenir(self):
        yt = SahteYT(gec=3)
        yukle.degistir_istegi(yt, SIMDI)
        self.assertEqual(self.durum["aktif"], "kreatin")
        self.assertIsNone(self.istek())

    def test_yayindaki_ya_da_saati_yakin_videoya_dokunulmaz(self):
        for yt, simdi in ((SahteYT("public"), SIMDI), (SahteYT(), dt.datetime(2027, 1, 5, 3, 0, tzinfo=dt.timezone.utc))):
            O.json_yaz(os.path.join(self.kok, "calistir.json"), {"degistir": ["kreatin"]})
            yukle.degistir_istegi(yt, simdi)
            self.assertEqual(yt.guncelleme, [])
            self.assertTrue(os.path.exists(os.path.join(self.pdir, "yayin.json")))


if __name__ == "__main__":
    unittest.main()
