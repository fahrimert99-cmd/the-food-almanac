// Sahne 26 — açılıştaki çalışma: 60–89 yaş, dört hafta, 80 kişiden 61'i.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const SUTUN = [703, 764, 827, 889, 949];
const SATIR = [260, 324, 391, 453];

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGun = K(1, "alternate days");
  const tHafta = K(1, "four weeks");
  const aGun = eout(ilerle(t, tGun, 0.5));
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1810])}>
        {/* takvim başlığındaki sahte yazı satırları örtülür */}
        <div style={{ position: "absolute", left: 680, top: 133, width: 346, height: 101, background: "#E9D5C9" }} />
        {/* gün aşırı: karelerin yarısı sırayla boyanır (şematik) */}
        {SATIR.flatMap((y, r) => SUTUN.map((x, c) => {
          const i = r * 5 + c;
          if (i % 2) return null;
          const [sc, al] = pop(t, tGun + (i / 2) * 0.09, 0.35);
          return <div key={i} style={{ position: "absolute", left: x + 4, top: y + 4, width: 46, height: 49, borderRadius: 4,
            background: RENK.altin, opacity: al * 0.9, transform: `scale(${sc})` }} />;
        }))}
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 1200, top: 150, width: 640, height: 6, background: RENK.altin,
        transformOrigin: "0 50%", transform: `scaleX(${eout(ilerle(t, K(0, "study from the opening"), 0.6))})` }} />
      <Baslik t={t} bas={K(0, "study from the opening")} metin="THE OPENING STUDY" x={1520} y={200} boyut={30} renk={RENK.lacivert}
        hiza="orta" font="inter" aralik={5} />
      <Baslik t={t} bas={K(1, "Older men")} metin="OLDER MEN, 60–89" x={1520} y={305} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tHafta} metin={s.meta.baslik?.satirlar[0] ?? "FOUR WEEKS"} x={1520} y={430} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "80")} vurgu="80" not="recruited" x={1340} y={560} renk={RENK.gri} genislik={270} />
      <VurguRozet t={t} bas={K(2, "61")} vurgu={s.meta.baslik?.vurgu ?? "61"} not="in the results" x={1700} y={560} genislik={270} />
      <div style={{ position: "absolute", left: 1475, top: 620, width: 90, textAlign: "center", opacity: eout(ilerle(t, K(2, "61"), 0.4)),
        fontFamily: ANTON, fontSize: 60, color: RENK.altin }}>→</div>
      {/* takvim açıklaması */}
      <div style={{ position: "absolute", left: 1085, top: 862, opacity: aGun, display: "flex", alignItems: "center", gap: 12,
        fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>
        <span style={{ width: 28, height: 28, borderRadius: 5, background: RENK.altin }} />
        FASTING DAY
        <span style={{ fontWeight: 600, fontSize: 20, color: RENK.gri, letterSpacing: 2, marginLeft: 8 }}>ILLUSTRATIVE</span>
      </div>
    </>
  );
};

export default S26;
