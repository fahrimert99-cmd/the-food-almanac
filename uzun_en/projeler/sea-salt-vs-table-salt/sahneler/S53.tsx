// Sahne 53: 5. adım — tadı tuzla değil, başka şeylerle kur.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCut = K(2, "Cut back"), tTad = K(3, "Taste the food");
  const cikis = tCut + 0.4;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(1, "lemon juice")} bitis={cikis} capa={[320, 710]} konum={[180, 905]} metin="LEMON" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "garlic")} bitis={cikis} capa={[790, 780]} konum={[1090, 850]} metin="GARLIC" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "pepper")} bitis={cikis} capa={[455, 895]} konum={[760, 920]} metin="PEPPER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "herbs")} bitis={cikis} capa={[900, 290]} konum={[1070, 150]} metin="HERBS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={0.05} metin="STEP 5" x={1242} y={190} boyut={34} renk={RENK.altin} font="inter" aralik={7} />
      <BaslikBlok t={t} bas={K(1, "Build flavor")} satirlar={s.meta.baslik?.satirlar ?? ["ADD FLAVOR,", "NOT SALT"]} x={1236} y={290} boyut={108} />
      <Liste t={t} x={1240} y={540} aralik={110} boyut={36} genislik={640} ogeler={[
        { bas: tCut, metin: "Cut back gradually" },
        { bas: K(2, "time to adjust"), metin: "Let taste adjust" },
        { bas: tTad, metin: "Taste food first", renk: RENK.koyuYesil },
      ]} />
      <Baslik t={t} bas={K(1, "vinegar")} bitis={tCut - 0.25} metin="+ VINEGAR" x={1240} y={580} boyut={60} renk={RENK.altin} />
    </>
  );
};

export default S53;
