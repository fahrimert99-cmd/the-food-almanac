// Sahne 46 — 3. ipucu: su, süt ya da peynir. Sağ alttaki sahte imza kâğıt yamayla örtülür.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "settle"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [20, 15, 1880], [60, 40, 1780])}>
        {/* imza yaması: gölge renginde, gölge kenarını izler */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M1008 902 Q1040 892 1070 893 L1100 894 L1101 908 Q1075 921 1040 927 L1009 930 Z" fill="#C4CCC6" />
        </svg>
        <Etiket t={t} bas={K(1, "plain water")} capa={[300, 660]} konum={[235, 330]} metin="PLAIN WATER" renk={RENK.lacivert} boyut={30} />
        <Etiket t={t} bas={K(2, "milk")} capa={[720, 420]} konum={[1020, 330]} metin="MILK" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(2, "cheese")} capa={[900, 690]} konum={[1170, 610]} metin="CHEESE" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={0.15} metin={s.meta.baslik!.satirlar[0]} x={1220} y={230} boyut={140} renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={1500} y={440} boyut={34} numarali={false} adimlar={[
        { bas: K(1, "swish"), metin: "SWISH", renk: RENK.lacivert },
        { bas: K(1, "and swallow"), metin: "SWALLOW", renk: RENK.yesil },
      ]} />
      <div style={{ position: "absolute", left: 1220, top: 780, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="HELPS SETTLE ACID" renk={RENK.yesil} boyut={36} />
      </div>
    </>
  );
};

export default S46;
