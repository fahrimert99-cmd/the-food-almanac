// Sahne 3 — vaat: farkın olası nedeni ve kavanozda bakılacaklar.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1780])}>
        <Etiket t={t} bas={K(0, "your jar")} capa={[575, 620]} konum={[1020, 300]} metin="YOUR JAR" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={1240} y={330} boyut={88} renk={RENK.koyuYesil} />
      <Liste t={t} x={1240} y={450} aralik={120} boyut={35} genislik={660} ogeler={[
        { bas: K(0, "may explain"), metin: "What may explain the gap", renk: RENK.altin },
        { bas: K(0, "exactly"), metin: "What to check on your jar", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S03;
