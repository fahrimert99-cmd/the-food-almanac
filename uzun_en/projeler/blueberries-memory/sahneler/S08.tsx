// Sahne 8 — merak hücre ve hayvan çalışmalarından; insan çalışması değil.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHayir = K(1, "not studies");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "blueberry compounds")} capa={[1300, 790]} konum={[1520, 630]} metin="BLUEBERRY COMPOUNDS" renk={RENK.lacivert} />
      </Kamera>
      <Liste t={t} x={1140} y={150} aralik={100} boyut={44} genislik={700} isaret="nokta" ogeler={[
        { bas: K(0, "cell"), metin: "CELL STUDIES", renk: RENK.altin },
        { bas: K(0, "animal"), metin: "ANIMAL STUDIES", renk: RENK.altin },
      ]} />
      <Baslik t={t} bas={K(0, "aging brain")} bitis={tHayir - 0.2} metin="AGING BRAIN CELLS?" x={1140} y={420} boyut={66} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tHayir} ad="carpi" x={1185} y={390} zemin={RENK.mercan} />
      <Baslik t={t} bas={tHayir} metin="NOT IN PEOPLE" x={1255} y={390} boyut={66} renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "question")} ad="soru" x={1185} y={505} zemin={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "only")} metin="ONLY A QUESTION" x={1255} y={505} boyut={66} renk={RENK.lacivert} />
    </>
  );
};

export default S08;
