// Sahne 39 — evde ölçüm ve kayıt.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "home monitor")} capa={[1050, 345]} konum={[1110, 230]} metin="HOME MONITOR" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "record")} capa={[1380, 560]} konum={[1560, 270]} metin="YOUR RECORD" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "whether it helps")} metin="IS IT HELPING YOU?" x={960} y={120} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={960} y={918} numarali={false} adimlar={[
        { bas: K(1, "same way"), metin: "SAME WAY", renk: RENK.yesil },
        { bas: K(1, "each time"), metin: "EACH TIME", renk: RENK.yesil },
        { bas: K(1, "share"), metin: "SHARE WITH DOCTOR", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S39;
