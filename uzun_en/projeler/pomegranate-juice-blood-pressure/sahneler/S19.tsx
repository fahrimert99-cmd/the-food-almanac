// Sahne 19 — fazlası daha iyi demek değil: küçük bardak ile dolu sürahi.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNet = K(1, "wasn't statistically clear");
  const [sc, al] = pop(t, tNet, 0.55);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [40, 40, 1760])}>
        <Etiket t={t} bas={K(1, "more than 300")} capa={[620, 450]} konum={[230, 300]} metin="OVER 300 mL" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "more")} satirlar={s.meta.baslik?.satirlar ?? []} x={1480} y={220} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "300 milliliters")} vurgu="> 300 mL" not="a day" x={1480} y={420} genislik={500} boyut={100} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1480, top: 632, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "roughly a cup"), 0.4)),
        fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap" }}>roughly 1¼ cups</div>
      <Ikon t={t} bas={tNet} ad="soru" x={1480} y={745} boyut={88} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 1480, top: 808, transform: `translateX(-50%) scale(${sc})`, opacity: al, textAlign: "center",
        whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 34, letterSpacing: 1.5 }}>NOT STATISTICALLY CLEAR</div>
        <div style={{ fontSize: 28, fontWeight: 600, opacity: eout(ilerle(t, K(1, "top number"), 0.4)) }}>for the top number</div>
      </div>
    </>
  );
};

export default S19;
