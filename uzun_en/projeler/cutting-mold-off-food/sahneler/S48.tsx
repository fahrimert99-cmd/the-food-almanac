// Sahne 48 — acil yardım belirtileri: liste sağdaki boş kâğıtta, telefon etiketi solda.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHelp = K(0, "medical help");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={tHelp} capa={[800, 400]} konum={[800, 190]} metin="CALL FOR HELP" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={tHelp} metin="GET HELP IF..." x={1140} y={220} boyut={100} renk={RENK.lacivert} />
      <Liste t={t} x={1150} y={320} isaret="nokta" aralik={84} boyut={40} genislik={700} ogeler={[
        { bas: K(0, "trouble breathing"), metin: "Trouble breathing", renk: RENK.mercan },
        { bas: K(1, "nausea"), metin: "Nausea", renk: RENK.mercan },
        { bas: K(1, "fever"), metin: "Fever", renk: RENK.mercan },
        { bas: K(1, "diarrhea"), metin: "Diarrhea", renk: RENK.mercan },
      ]} />
      <Baslik t={t} bas={K(2, "allergic reactions")} metin="ALLERGIC REACTIONS" x={1140} y={740} boyut={68} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "sometimes")} metin="Mold can set them off, sometimes after a delay" x={1145} y={800} boyut={34} genislik={650} />
    </>
  );
};

export default S48;
