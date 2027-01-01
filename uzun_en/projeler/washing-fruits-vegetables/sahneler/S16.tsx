// Sahne 16 — temiz havluyla kurulamak.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKur = K(0, "pat"), tHavlu = K(0, "clean towel"), tKagit = K(0, "paper towel");
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [60, 40, 1800])}>
        <Etiket t={t} bas={tHavlu} metin="CLEAN TOWEL" capa={[990, 880]} konum={[420, 900]} renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={tKur} metin="PAT DRY" x={80} y={160} boyut={130} renk={RENK.koyuYesil} />
      <Not t={t} bas={tKagit} metin="or a paper towel" x={86} y={250} boyut={36} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "reduce bacteria")} vurgu="A LITTLE" not="fewer bacteria" x={230} y={320} boyut={72} genislik={300} />
    </>
  );
};

export default S16;
