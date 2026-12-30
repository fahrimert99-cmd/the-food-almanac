// Sahne 28 — deneyin düzeni: beyaz ekmek + fıstık, 10 sağlıklı yetişkin, 2 saat.
import React from "react";
import { Etiket, INTER, IkonYol, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTakip = K(0, "tracked");
  const [sc, al] = pop(t, tTakip, 0.5);
  const dolu = eout(ilerle(t, K(0, "for two"), 1.0));
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "white bread")} capa={[800, 480]} konum={[230, 450]} metin="WHITE BREAD" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "them to") - 0.05} capa={[1350, 690]} konum={[1660, 850]} metin="PISTACHIOS" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "Cyril")} />}
      <VurguRozet t={t} bas={K(0, "10")} vurgu="10" not="healthy adults" x={230} y={160} genislik={320} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "average")} vurgu="48" not="average age" x={1690} y={160} genislik={320} />
      <div style={{ position: "absolute", left: 960, top: 90, width: 640, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "16px 30px 20px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: INTER, fontWeight: 800,
          fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert }}>
          <IkonYol ad="saat" boyut={40} renk={RENK.lacivert} kalinlik={4} />
          BLOOD SUGAR · 2 HOURS
        </div>
        <div style={{ marginTop: 14, height: 14, borderRadius: 7, background: "#E4DDCC", overflow: "hidden" }}>
          <div style={{ width: `${dolu * 100}%`, height: "100%", background: RENK.altin }} />
        </div>
      </div>
    </>
  );
};

export default S28;
