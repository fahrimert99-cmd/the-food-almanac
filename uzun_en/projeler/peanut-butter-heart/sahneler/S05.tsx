// Sahne 5 — yer fıstığı bitkisi: baklagil, ama yemiş gibi davranır; kavrulup öğütülür.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(1, "behaves"), 0.5);
  const [sc2, al2] = pop(t, K(1, "study them"), 0.5);
  const cik = sol(t, c[2].bas - 0.2);
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "peanut")} capa={[390, 790]} konum={[190, 560]} metin="PEANUT" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "beans")} bitis={c[2].bas} capa={[850, 650]} konum={[1130, 580]} metin="BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "lentils")} bitis={c[2].bas} capa={[1010, 765]} konum={[1330, 880]} metin="LENTILS" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "legume")} satirlar={s.meta.baslik!.satirlar} x={1840} y={220} boyut={104} hiza="sag" />
      <div style={{ position: "absolute", right: 80, top: 440, transform: `scale(${sc})`, transformOrigin: "100% 50%", opacity: al * cik }}>
        <Hap metin="EATEN LIKE A NUT" renk={RENK.altin} boyut={34} />
      </div>
      <div style={{ position: "absolute", right: 80, top: 540, transform: `scale(${sc2})`, transformOrigin: "100% 50%", opacity: al2 * cik }}>
        <Hap metin="STUDIED TOGETHER" renk={RENK.yesil} boyut={34} />
      </div>
      <AdimAkisi t={t} x={1470} y={620} boyut={28} adimlar={[
        { bas: K(2, "roasted"), metin: "ROASTED", renk: RENK.altin },
        { bas: K(2, "ground"), metin: "GROUND", renk: RENK.koyuYesil },
        { bas: K(2, "smooth"), metin: "SMOOTH", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S05;
