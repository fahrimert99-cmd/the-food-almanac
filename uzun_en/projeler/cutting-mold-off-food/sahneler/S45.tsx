import React from "react";
import { AdimAkisi, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1830])}>
        <Etiket t={t} bas={K(0, "covered")} capa={[520, 320]} konum={[220, 210]} metin="COVERED" renk={RENK.yesil} />
      </Kamera>
      <AdimAkisi t={t} x={900} y={88} boyut={30} adimlar={[
        { bas: K(0, "buy amounts"), metin: "BUY LESS", renk: RENK.altin },
        { bas: K(0, "keep foods"), metin: "COVER", renk: RENK.yesil },
        { bas: K(0, "three to four"), metin: "LEFTOVERS: 3–4 DAYS", renk: RENK.yesil },
      ]} />
      <VurguRozet t={t} bas={K(1, "two hours")} vurgu="2 HOURS" not="max. left out, perishable foods" x={210} y={520} genislik={330} boyut={88} renk={RENK.mercan} />
    </>
  );
};

export default S45;
