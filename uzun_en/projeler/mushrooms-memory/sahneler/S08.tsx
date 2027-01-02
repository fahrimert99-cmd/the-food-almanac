// Sahne 8 — ergotiyonein: özellikleri, vücut üretemez, mantar ana kaynaklardan.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIki = K(1, "Your body");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={K(1, "mushrooms")} capa={[290, 520]} konum={[230, 240]} metin="MUSHROOMS" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "ergothioneine") - 0.4} satirlar={s.meta.baslik?.satirlar ?? ["ONE SPECIAL", "COMPOUND"]} x={1550} y={200} boyut={100} hiza="orta" />
      <BaslikBlok t={t} bas={K(0, "ergothioneine")} satirlar={["ERGOTHIONEINE"]} x={1550} y={450} boyut={72} hiza="orta" renkler={[RENK.altin]} />
      <Liste t={t} x={1260} y={540} aralik={92} boyut={36} genislik={640} isaret="nokta" ogeler={[
        { bas: K(0, "antioxidant"), metin: "ANTIOXIDANT", bitis: tIki - 0.2 },
        { bas: K(0, "anti-inflammatory"), metin: "ANTI-INFLAMMATORY", bitis: tIki - 0.2 },
      ]} />
      <Liste t={t} x={1260} y={540} aralik={92} boyut={36} genislik={640} isaret="carpi" ogeler={[
        { bas: K(1, "cannot make"), metin: "BODY CAN'T MAKE IT", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1260} y={632} boyut={36} genislik={640} isaret="onay" ogeler={[
        { bas: K(1, "main food"), metin: "A MAIN FOOD SOURCE" },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S08;
