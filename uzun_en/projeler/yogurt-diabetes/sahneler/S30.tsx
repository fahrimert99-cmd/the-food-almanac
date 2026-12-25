// Sahne 30 — nitelikli sağlık iddiası, tam iddiadan daha düşük eşik.
import React from "react";
import { BaslikBlok, INTER, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "clear warning"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 17, 1860])} />
      <BaslikBlok t={t} bas={K(0, "qualified")} satirlar={["QUALIFIED", "HEALTH CLAIM"]} x={56} y={200} boyut={62} />
      <Not t={t} bas={K(1, "lower bar")} metin="A lower bar" x={60} y={345} boyut={38} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "full")} satirlar={["FULL", "HEALTH CLAIM"]} x={1876} y={320} boyut={52} hiza="sag"
        renkler={[RENK.lacivert, RENK.lacivert]} />
      <Not t={t} bas={K(1, "significant")} metin="Requires significant agreement among scientists" x={1876} y={440} hiza="sag" genislik={350} boyut={32} />
      <VurguRozet t={t} bas={K(2, "may")} vurgu="“MAY”" x={210} y={440} genislik={300} boyut={96} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 56, top: 840, width: 310, transform: `scale(${sc})`, opacity: al, textAlign: "center",
        background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 24, padding: "14px 12px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, lineHeight: 1.3, color: RENK.mercan }}>CLEAR WARNING<br />ABOUT EVIDENCE</div>
    </>
  );
};

export default S30;
