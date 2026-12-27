// Su asıl faydalı kısım: görsel sola kayar, sağda üç madde.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const p = einout(ilerle(t, 0, 1.6));
  const [x, y, w] = kameraYolu(t, s.sure, [300, 30, 1800], [330, 46, 1740]);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={[40 + (x - 40) * p, y, w]} sinirla={false}>
        <Etiket t={t} bas={K(0, "water")} capa={[830, 720]} konum={[470, 300]} metin="THE WATER" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.8))} genislik={820} />
      <BaslikBlok t={t} bas={K(0, "useful part")} satirlar={["THE USEFUL", "PART"]} x={1860} y={220} boyut={86} hiza="sag" />
      <Liste t={t} x={1350} y={450} aralik={140} boyut={34} genislik={520} isaret="onay" ogeler={[
        { bas: K(1, "replace fluid"), metin: "REPLACES FLUID AFTER THE NIGHT" },
        { bas: K(1, "thirst fades"), metin: "MATTERS MORE AS THIRST FADES", renk: RENK.altin },
        { bas: K(1, "lowers the chance"), metin: "LOWERS REPEAT KIDNEY STONE CHANCE", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S51;
