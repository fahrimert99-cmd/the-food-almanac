// Sahne 29 — benzer iki üründe potasyum neredeyse iki kat farklı olabilir (ileride).
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTut = K(0, "Hold"), tEtiket = K(0, "label detail"), tIki = K(0, "two similar"), tKat = K(0, "nearly double");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [100, 56, 1720])}>
        <Etiket t={t} bas={tEtiket} capa={[955, 480]} konum={[960, 885]} metin="LABEL DETAIL LATER" renk={RENK.altin} boyut={32} />
        <Ikon t={t} bas={tIki} ad="soru" x={595} y={550} boyut={140} zemin={RENK.lacivert} />
        <Ikon t={t} bas={tIki + 0.4} ad="soru" x={1320} y={550} boyut={140} zemin={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={tTut} bitis={tKat - 0.3} metin="HOLD THAT THOUGHT" x={960} y={170} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={tKat} vurgu="NEARLY 2×" not="difference in potassium" x={960} y={60} genislik={520} boyut={100} />
    </>
  );
};

export default S29;
