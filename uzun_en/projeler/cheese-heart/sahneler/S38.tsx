// Sahne 38 — 1 ons çedar: ~6,5 g protein, ~200 mg kalsiyum; 70 yaş üstü hedef 1.200 mg/gün.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHedef = K(1, "Adults");
  const a = eout(ilerle(t, tHedef, 0.6));
  const pay = eout(ilerle(t, K(1, "1,200"), 1.0));
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "cheddar")} capa={[330, 650]} konum={[260, 960]} metin="CHEDDAR" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "ounce")} satirlar={["1 OUNCE"]} x={1460} y={185} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "six and a half")} vurgu="≈ 6.5 g" not="protein" x={1305} y={285} genislik={330} boyut={92} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(0, "200")} vurgu="≈ 200 mg" not="calcium in cheddar" x={1685} y={285} genislik={380} boyut={92} />
      <div style={{ position: "absolute", left: 1080, top: 560, width: 760, opacity: a, transform: `translateY(${(1 - a) * 14}px)`, textAlign: "center" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.lacivert }}>ADULTS OVER 70</div>
        <div style={{ fontFamily: ANTON, fontSize: 120, lineHeight: 1.15, color: RENK.koyuYesil, opacity: eout(ilerle(t, K(1, "1,200"), 0.4)) }}>1,200 mg</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, opacity: eout(ilerle(t, K(1, "calcium"), 0.4)) }}>calcium advised daily</div>
        {/* 200 / 1.200 oranında şerit */}
        <div style={{ position: "relative", height: 46, marginTop: 30, borderRadius: 999, border: `4px solid ${RENK.lacivert}`, background: "#FCF8EC", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(200 / 1200) * 100 * pay}%`, background: RENK.altin }} />
        </div>
        <div style={{ marginTop: 12, textAlign: "left", fontFamily: INTER, fontWeight: 700, fontSize: 26, color: RENK.altin, opacity: pay }}>1 oz cheddar ≈ 200 mg</div>
      </div>
    </>
  );
};

export default S38;
