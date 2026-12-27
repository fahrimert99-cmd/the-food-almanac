// Sahne 9 — kalsiyum, D vitamini, protein: solda yemekler, sağda üç satır.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCa = K(0, "Calcium"), tD = K(1, "Vitamin D"), tEm = K(1, "absorb"), tP = K(2, "protein"),
    tB = K(2, "building"), tKemik = K(2, "bone"), tKas = K(2, "muscles");
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={tCa} capa={[420, 280]} konum={[810, 210]} metin="CALCIUM" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={tP} capa={[850, 560]} konum={[950, 400]} metin="PROTEIN" renk={RENK.yesil} boyut={30} />
      </Kamera>
      <Baslik t={t} bas={tCa} metin="CALCIUM" x={1140} y={250} boyut={112} renk={RENK.lacivert} />
      <Baslik t={t} bas={tD} metin="VITAMIN D" x={1140} y={425} boyut={112} renk={RENK.altin} />
      <Not t={t} bas={tEm} metin="helps your intestine absorb it" x={1144} y={490} boyut={34} />
      <Baslik t={t} bas={tP} metin="PROTEIN" x={1140} y={640} boyut={112} renk={RENK.koyuYesil} />
      <Not t={t} bas={tB} metin="building material for:" x={1144} y={705} boyut={34} />
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <AdimAkisi t={t} numarali={false} x={1370} y={810} boyut={34}
          adimlar={[{ bas: tKemik, metin: "BONE", renk: RENK.yesil }]} />
        <AdimAkisi t={t} numarali={false} x={1630} y={810} boyut={34}
          adimlar={[{ bas: tKas, metin: "MUSCLES", renk: RENK.yesil }]} />
      </div>
    </>
  );
};

export default S09;
