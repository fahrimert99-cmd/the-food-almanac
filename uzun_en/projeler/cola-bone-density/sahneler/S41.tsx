// Sahne 41 — çok kola içenler başka yönlerden de farklı olabilir: hareket, beslenme, genel sağlık.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "lot of cola")} capa={[800, 300]} konum={[450, 310]} metin="HEAVY COLA DRINKERS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "how much they move")} capa={[600, 630]} konum={[280, 500]} metin="MOVEMENT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "what they eat")} capa={[1220, 550]} konum={[1590, 460]} metin="DIET" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "general health")} capa={[1120, 820]} konum={[1580, 800]} metin="GENERAL HEALTH" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "differ")} satirlar={["OTHER", "DIFFERENCES"]} x={1540} y={190} boyut={90} hiza="orta" />
    </>
  );
};

export default S41;
