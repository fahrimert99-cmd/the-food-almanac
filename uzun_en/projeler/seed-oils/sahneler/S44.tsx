// Sahne 44: katı yağ yerine sıvı yağ
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSwap = K(0, "simple swap"), tSivi = K(1, "liquid oil"), tKati = K(1, "butter or lard");
  const tY = K(1, "sautéing"), tS = K(1, "roasting"), tT = K(1, "browning");
  const tSon = K(2, "You don't"), tAz = K(2, "use less");
  const [sc, al] = pop(t, tKati, 0.5);
  const cizgi = eout(ilerle(t, tKati + 0.45, 0.5));
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [10, 0, 1900], [60, 10, 1810])}>
        <Etiket t={t} bas={tSivi} capa={[990, 440]} konum={[700, 290]} metin="LIQUID OIL" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={tSwap} metin="THE SIMPLE SWAP" x={60} y={180} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 60, top: 290, opacity: al * sol(t, tSon), transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="BUTTER OR LARD" renk={RENK.mercan} boyut={30} />
        <div style={{ position: "absolute", left: 0, top: "50%", height: 6, width: `${cizgi * 100}%`, background: RENK.mercan }} />
      </div>
      <Liste t={t} x={40} y={430} aralik={84} boyut={28} isaret="onay" genislik={460} ogeler={[
        { bas: tY, metin: "SAUTÉING EGGS", bitis: tSon },
        { bas: tS, metin: "ROASTING VEG", bitis: tSon },
        { bas: tT, metin: "BROWNING CHICKEN", bitis: tSon },
      ]} />
      <Baslik t={t} bas={tSon + 0.45} metin="KEEP SOME" x={60} y={430} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={tSon + 0.65} metin="BUTTER" x={60} y={520} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={tAz} metin="JUST USE LESS" x={60} y={620} boyut={52} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "entirely")} metin="no need to give it up entirely" x={62} y={670} boyut={26} genislik={300} />
    </>
  );
};

export default S44;
