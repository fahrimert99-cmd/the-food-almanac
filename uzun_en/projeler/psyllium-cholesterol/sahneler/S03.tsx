import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = s.meta.baslik!.satirlar;
  const tMiktar = K(0, "how much was"), tSu = K(0, "how much water"), tAra = K(0, "space it");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 25, 1860])}>
        {/* görselin sağındaki açık şerit sol zemin tonuna eşitlenir */}
        <div style={{ position: "absolute", left: 1166, top: 0, width: 760, height: 1080, background: "linear-gradient(to right, #fff 0px, rgb(236,226,204) 2.5px)", mixBlendMode: "multiply" }} />
        <Etiket t={t} bas={tMiktar} capa={[610, 650]} konum={[640, 220]} metin="PSYLLIUM" renk={RENK.altin} />
        <Etiket t={t} bas={tSu} capa={[360, 480]} konum={[230, 200]} metin="WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "medicines")} capa={[975, 530]} konum={[1070, 330]} metin="MEDICINES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "end")} metin={satir[0]} x={1590} y={230} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "know")} metin={satir[1]} x={1590} y={340} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      <Liste t={t} x={1310} y={460} aralik={120} boyut={34} genislik={570} ogeler={[
        { bas: tMiktar, metin: "Amount studied", renk: RENK.altin },
        { bas: tSu, metin: "Water to use", renk: RENK.lacivert },
        { bas: tAra, metin: "Spacing from medicines", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S03;
