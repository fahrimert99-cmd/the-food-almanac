// Sahne 3 — videonun üç sorusu
import React from "react";
import { Ikon, Kamera, Liste, SP, RENK, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = [K(0, "how many"), K(0, "how long"), K(0, "who should")];
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Ikon t={t} bas={bas[0]} ad="soru" x={1010} y={385} boyut={110} zemin={RENK.yesil} />
        <Ikon t={t} bas={bas[1]} ad="saat" x={1340} y={330} boyut={150} zemin={RENK.altin} />
      </Kamera>
      <Liste t={t} x={60} y={340} aralik={130} boyut={40} genislik={460} ogeler={[
        { bas: bas[0], metin: "HOW MANY?", renk: RENK.yesil },
        { bas: bas[1], metin: "HOW LONG?", renk: RENK.altin },
        { bas: bas[2], metin: "WHO SKIPS?", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S03;
