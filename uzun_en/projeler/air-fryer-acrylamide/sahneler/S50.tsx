// Sahne 50 — özet 1/4: çok daha az yağ; uzun vadeli sağlık ölçülmedi.
import React from "react";
import { BaslikBlok, Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "did not test") - 0.05, 0.55);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        {/* paneldeki sahte yazı yaması */}
        <div style={{ position: "absolute", left: 586, top: 530, width: 44, height: 19, borderRadius: 8,
          background: "radial-gradient(ellipse, #232321 60%, rgba(35,35,33,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "air fryer")} capa={[450, 560]} konum={[200, 260]} metin="AIR FRYER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "far less oil")} capa={[848, 872]} konum={[985, 440]} metin="FAR LESS OIL" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin="TAKEAWAY 1 OF 4" />
      <BaslikBlok t={t} bas={K(1, "much less fat")} satirlar={["MUCH LESS", "FAT"]} x={1860} y={210} boyut={100} hiza="sag" />
      <div style={{ position: "absolute", right: 60, top: 390, opacity: al, transform: `scale(${sc})`, transformOrigin: "100% 50%",
        display: "flex", alignItems: "center", gap: 16, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 24,
        padding: "14px 28px 14px 18px", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
        <span style={{ width: 62, height: 62, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="soru" boyut={44} renk="#fff" />
        </span>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, lineHeight: 1.25, color: RENK.lacivert }}>
          LONG-TERM HEALTH<br /><span style={{ color: RENK.mercan }}>NOT TESTED</span>
        </span>
      </div>
    </>
  );
};

export default S50;
