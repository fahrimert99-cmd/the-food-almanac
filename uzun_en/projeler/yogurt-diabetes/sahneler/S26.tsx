// Sahne 26 — karşılaştırma yoğurda karşı yoğurttu, hiç yoğurt yemeyene karşı değil.
import React from "react";
import { Baslik, Etiket, Ikon, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSon = c[1].bas;
  const [sc, al] = pop(t, K(0, "no yogurt"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [40, 25, 1840], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "probiotic")} bitis={tSon - 0.2} capa={[610, 390]} konum={[560, 170]} metin="PROBIOTIC YOGURT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "ordinary")} bitis={tSon - 0.2} capa={[1310, 390]} konum={[1350, 170]} metin="ORDINARY YOGURT" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 862, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 999, padding: "12px 34px", fontFamily: INTER,
        fontWeight: 800, fontSize: 32, letterSpacing: 1.5, color: RENK.mercan }}>NOT COMPARED WITH NO YOGURT</div>
      <div style={{ opacity: eout(ilerle(t, tSon, 0.4)) }}>
        <Baslik t={t} bas={K(1, "whether")} metin="YOGURT ITSELF?" x={960} y={150} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      </div>
      <Ikon t={t} bas={K(1, "helps")} ad="soru" x={960} y={305} boyut={100} zemin={RENK.altin} />
    </>
  );
};

export default S26;
