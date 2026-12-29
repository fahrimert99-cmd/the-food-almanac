// Sahne 2 — ipucu: sebze tozu + paketin söylediği ters anlam.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [so, ao] = pop(t, K(0, "opposite"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "vegetable powder")} capa={[400, 535]} konum={[390, 250]} metin="VEGETABLE POWDER" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "catch")} metin="THE CATCH" x={1550} y={150} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "wording rule")} vurgu="+ A RULE" not="about wording" x={1550} y={240} genislik={420} boyut={76} />
      <div style={{ position: "absolute", left: 1550, top: 456, transform: `translate(-50%, -50%) scale(${so})`, opacity: ao }}>
        <Hap metin="SOUNDS OPPOSITE" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S02;
