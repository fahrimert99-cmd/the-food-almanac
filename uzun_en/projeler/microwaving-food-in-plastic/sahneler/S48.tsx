// Sahne 48 — yıpranmış kapları emekliye ayır.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [60, 45, 1780])}>
        <Etiket t={t} bas={K(1, "plastic containers")} capa={[560, 290]} konum={[400, 120]} metin="PLASTIC CONTAINER" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={700} />
      <BaslikBlok t={t} bas={K(1, "Replace")} satirlar={["RETIRE THE", "WORN ONES"]} x={1350} y={270} boyut={100} />
      <Liste t={t} x={1355} y={540} aralik={112} boyut={38} genislik={540} isaret="carpi" ogeler={[
        { bas: K(1, "cracked"), metin: "CRACKED", renk: RENK.mercan },
        { bas: K(1, "scratched"), metin: "SCRATCHED", renk: RENK.mercan },
        { bas: K(1, "worn from"), metin: "WORN FROM HEATING", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S48;
