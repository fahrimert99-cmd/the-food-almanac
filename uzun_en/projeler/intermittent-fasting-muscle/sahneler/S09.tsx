// Sahne 9 — yağsız doku: kas, su, diğer; günlük işler.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "climb stairs")} capa={[1330, 590]} konum={[1610, 440]} metin="CLIMB STAIRS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "carry groceries")} capa={[1070, 440]} konum={[1420, 250]} metin="CARRY GROCERIES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "get up")} capa={[700, 550]} konum={[280, 470]} metin="GET UP" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Lean tissue")} bitis={son} metin="LEAN TISSUE" x={70} y={290} boyut={88} renk={RENK.koyuYesil} />
      <Liste t={t} x={76} y={390} boyut={38} aralik={90} isaret="nokta" genislik={420} ogeler={[
        { bas: K(0, "muscle,"), metin: "Muscle", bitis: son },
        { bas: K(0, "water"), metin: "Water", bitis: son, renk: RENK.altin },
        { bas: K(0, "other parts"), metin: "Other parts", bitis: son, renk: RENK.lacivert },
      ]} />
      <VurguRozet t={t} bas={K(1, "after 60")} vurgu="AFTER 60" not="muscle worth protecting" x={1630} y={680} genislik={470} boyut={92} />
    </>
  );
};

export default S09;
