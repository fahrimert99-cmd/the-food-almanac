// Sahne 49 — yemek tedavinin yerini tutmaz: sağda uyarı, sonra bakım planı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPlan = K(1, "keep following");
  const cikis = K(1, "If you have") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 40, 1860], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "food")} bitis={cikis + 0.4} capa={[860, 310]} konum={[1010, 110]} metin="FOOD" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "no food")} satirlar={["NO FOOD", "REPLACES"]} x={1230} y={340} boyut={128} bitis={cikis}
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Not t={t} bas={K(0, "screening")} metin="screening or treatment" x={1236} y={580} boyut={46} agirlik={800} bitis={cikis} />
      <Not t={t} bas={K(1, "prostate cancer")} metin="If you have prostate cancer" x={1220} y={170} boyut={34} renk={RENK.gri} />
      <BaslikBlok t={t} bas={tPlan} satirlar={s.meta.baslik?.satirlar ?? []} x={1214} y={300} boyut={112} />
      <Liste t={t} x={1220} y={540} aralik={112} boyut={36} genislik={680} isaret="nokta" ogeler={[
        { bas: K(1, "talk with"), metin: "Talk with your team first", renk: RENK.koyuYesil },
        { bas: K(1, "changing"), metin: "Before changing your diet", renk: RENK.altin },
        { bas: K(1, "adding"), metin: "Or adding supplements", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S49;
