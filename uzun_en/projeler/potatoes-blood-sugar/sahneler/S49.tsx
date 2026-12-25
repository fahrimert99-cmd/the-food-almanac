// Sahne 49 — beşinci öneri: bazı günler patates yerine tam tahıl.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "potato")} capa={[1400, 660]} konum={[1640, 500]} metin="POTATO" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "whole wheat bread")} capa={[660, 640]} konum={[330, 480]} metin="WHOLE WHEAT BREAD" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "oats")} capa={[950, 470]} konum={[700, 330]} metin="OATS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Five")} metin="5" x={70} y={190} boyut={150} renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "Some days")} metin="SOME DAYS," x={190} y={150} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "trade")} metin="TRADE IT." x={190} y={238} boyut={70} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "lower risk")} vurgu="LOWER RISK" not="linked with whole grains as a group"
        x={1530} y={150} boyut={76} genislik={520} renk={RENK.koyuYesil} />
    </>
  );
};

export default S49;
