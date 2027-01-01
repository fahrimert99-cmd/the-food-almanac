// Sahne 36 — çalışmanın sınırları.
import React from "react";
import { AbsoluteFill, BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const m = RENK.mercan;
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(0, "useful comparison")} metin="TESTED: APPLE" capa={[940, 780]} konum={[1230, 890]} renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.25} satirlar={["TWO PESTICIDES", "ONE FRUIT"]} x={1180} y={230} boyut={92} />
      <Liste t={t} x={1180} y={470} boyut={36} aralik={100} genislik={700} isaret="carpi" ogeler={[
        { bas: K(0, "other pesticides"), metin: "Other pesticides", renk: m },
        { bas: K(0, "lettuce"), metin: "Lettuce or berries", renk: m },
        { bas: K(1, "test germs"), metin: "Germs not tested", renk: m },
        { bas: K(2, "added in the lab"), metin: "Residues added in a lab", renk: m },
      ]} />
    </AbsoluteFill>
  );
};

export default S36;
