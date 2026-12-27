// Sahne 15 — günlük doz: 24 g toz ≈ 1 su bardağı taze; diğer grup plasebo tozu.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const [sc, al] = pop(t, K(1, "placebo"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1790])}>
        <Etiket t={t} bas={K(0, "freeze-dried")} capa={[300, 640]} konum={[300, 165]} metin="FREEZE-DRIED" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "one cup")} capa={[870, 640]} konum={[1040, 165]} metin="≈ 1 CUP FRESH" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "got") - 0.1} satirlar={b?.satirlar ?? ["DAILY DOSE"]} x={1500} y={320} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "24")} vurgu={b?.vurgu ?? "24 g"} not="freeze-dried blueberry a day" x={1500} y={420} genislik={480} boyut={130} />
      <div style={{ position: "absolute", left: 1260, top: 700, width: 480, transform: `scale(${sc})`, opacity: al, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "18px 0", fontFamily: INTER, fontWeight: 800,
        color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontSize: 24, letterSpacing: 3, color: RENK.gri }}>THE OTHERS</div>
        <div style={{ fontSize: 38 }}>PLACEBO POWDER</div>
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S15;
