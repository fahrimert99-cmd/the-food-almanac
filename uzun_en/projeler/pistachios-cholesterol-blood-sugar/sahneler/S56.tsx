// Sahne 56: küçük kaseye koy, paketi kaldır
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "small dish")} capa={[850, 840]} konum={[260, 760]} metin="SMALL DISH" renk={RENK.yesil} boyut={36} />
        <Etiket t={t} bas={K(0, "the bag")} capa={[860, 250]} konum={[360, 320]} metin="THE BAG" renk={RENK.mercan} boyut={36} />
      </Kamera>
      <Baslik t={t} bas={K(0, "simple habit")} metin="A SIMPLE HABIT" x={60} y={180} boyut={84} renk={RENK.koyuYesil} />
      <Liste t={t} x={1370} y={170} aralik={96} boyut={40} genislik={520} ogeler={[
        { bas: K(0, "pour"), metin: "POUR A PORTION" },
        { bas: K(0, "put the bag"), metin: "BAG AWAY" },
        { bas: K(0, "sit down"), metin: "THEN SIT DOWN" },
      ]} />
    </>
  );
};

export default S56;
