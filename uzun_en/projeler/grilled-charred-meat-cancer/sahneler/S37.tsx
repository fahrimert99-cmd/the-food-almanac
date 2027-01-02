// Sahne 37 — alkolden kaçınanlar: eczacıya sor ya da sirke / limon marinatı.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [80, 45, 1780], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "medicines")} metin="MEDICINES" capa={[1420, 750]} konum={[1620, 420]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "vinegar")} metin="VINEGAR" capa={[630, 520]} konum={[370, 330]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "lemon")} metin="LEMON" capa={[860, 420]} konum={[1040, 270]} renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "avoid alcohol")} bitis={K(0, "ask your") - 0.1} metin="AVOID ALCOHOL?" x={1290} y={150} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "ask your")} bitis={K(0, "or simply") - 0.1} metin="ASK YOUR PHARMACIST" x={1290} y={150} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={1290} y={150} boyut={36} numarali={false} adimlar={[
        { bas: K(0, "or simply"), metin: "OR SIMPLY", renk: RENK.altin },
        { bas: K(0, "vinegar"), metin: "VINEGAR OR LEMON MARINADE", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S37;
