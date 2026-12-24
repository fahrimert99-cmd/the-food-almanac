// Sahne 44 — küçük çalışma; daha sert muzu denemek. Pencere alttaki sahte yazıyı dışarıda tutar.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [130, 20, 1700], [210, 50, 1580])}>
      <Etiket t={t} bas={K(0, "very small")} capa={[640, 400]} konum={[400, 210]} metin="VERY SMALL STUDY" renk={RENK.mercan} />
      <Etiket t={t} bas={K(0, "hard to measure")} capa={[660, 640]} konum={[540, 800]} metin="HARD TO JUDGE AT HOME" renk={RENK.lacivert} />
      <Etiket t={t} bas={K(1, "firmer one")} capa={[1330, 500]} konum={[1530, 240]} metin="TRY A FIRMER ONE" renk={RENK.yesil} />
    </Kamera>
  );
};

export default S44;
