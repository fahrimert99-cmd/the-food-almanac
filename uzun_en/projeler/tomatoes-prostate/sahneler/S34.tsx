// Sahne 34 — az kanıt; iddialı reklama kuşkuyla bak.
import React from "react";
import { Baslik, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Rozet: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = (
  { t, bas, x, y, metin, renk, boyut = 34 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAd = K(2, "advertisement");
  const tKusku = K(2, "be skeptical");
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [110, 58, 1700])} />
      <Baslik t={t} bas={K(0, "little scientific")} metin="LITTLE EVIDENCE" x={960} y={170} boyut={128} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "supporting")} metin="supporting that claim, the agency added" x={960} y={262} boyut={36} hiza="orta" bitis={K(1, "That is")} />
      <Not t={t} bas={K(1, "cautious")} metin="About as cautious as a permitted claim can get" x={960} y={262} boyut={38} agirlik={800} hiza="orta" />
      <Rozet t={t} bas={tAd} x={400} y={430} metin="AD: VERY CONFIDENT?" renk={RENK.lacivert} />
      <Ikon t={t} bas={K(2, "far more")} ad="soru" x={1420} y={545} boyut={130} zemin={RENK.altin} />
      <Rozet t={t} bas={tKusku} x={960} y={850} metin="BE SKEPTICAL" renk={RENK.mercan} boyut={64} />
    </>
  );
};

export default S34;
