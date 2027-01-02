import React from "react";
import { AdimAkisi, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// İki mantar, deneme sonuçlarının sınırları
const SINIRLAR = [["small", "SMALL", 1160], ["short", "SHORT", 1345], ["not all positive", "NOT ALL POSITIVE", 1635]] as const;
const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/61" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "Lion's mane")} capa={[520, 340]} konum={[230, 170]} metin="LION'S MANE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "oyster")} capa={[1500, 590]} konum={[1740, 420]} metin="OYSTER" renk={RENK.altin} />
      </Kamera>
      <AdimAkisi t={t} x={1420} y={170} boyut={34} numarali={false} adimlar={[
        { bas: K(0, "hopeful"), metin: "HOPEFUL SIGNALS", renk: RENK.yesil },
      ]} />
      {SINIRLAR.map(([k, metin, x]) => (
        <AdimAkisi key={k} t={t} x={x} y={270} boyut={30} numarali={false} adimlar={[{ bas: K(0, k), metin, renk: RENK.mercan }]} />
      ))}
    </>
  );
};
export default S61;
