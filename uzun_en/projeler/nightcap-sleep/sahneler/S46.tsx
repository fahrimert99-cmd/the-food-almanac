// 2. fikir: az, erken, yemekle. Sonda uyarı: erken içmek çare değil.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tE = K(2, "Earlier");
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(1, "meal")} capa={[720, 520]} konum={[280, 330]} metin="WITH A MEAL" renk={RENK.yesil} bitis={tE} />
        <Etiket t={t} bas={K(1, "less")} capa={[1455, 300]} konum={[1740, 560]} metin="SMALLER" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "Two")} bitis={K(1, "have less") - 0.2} vurgu="IDEA 2" x={330} y={120} genislik={300} boyut={64} />
      <AdimAkisi t={t} x={720} y={150} boyut={34} numarali={false} adimlar={[
        { bas: K(1, "less"), metin: "LESS", renk: RENK.yesil },
        { bas: K(1, "earlier"), metin: "EARLIER", renk: RENK.yesil },
        { bas: K(1, "meal"), metin: "WITH A MEAL", renk: RENK.yesil },
      ]} />
      <Baslik t={t} bas={tE + 0.3} metin="NOT A CURE" x={70} y={300} boyut={84} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "smaller")} vurgu="LESS ALCOHOL" not="less to disturb the night" x={1660} y={720} genislik={440} boyut={60} renk={RENK.koyuYesil} />
    </>
  );
};

export default S46;
