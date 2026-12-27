// Sahne 17 — bağlantı neden değildir: tabela yönleri (yüksek / düşük / fark yok), sonra sınır.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop, Hap } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.1;
  const [sm, am] = pop(t, K(2, "many other ways"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "higher risk")} bitis={son} capa={[830, 230]} konum={[1180, 230]} metin="HIGHER RISK" renk={RENK.mercan} boyut={36} />
        <Etiket t={t} bas={K(0, "lower risk")} bitis={son} capa={[735, 395]} konum={[1180, 420]} metin="LOWER RISK" renk={RENK.yesil} boyut={36} />
        <Etiket t={t} bas={K(0, "no difference")} bitis={son} capa={[540, 610]} konum={[1180, 610]} metin="NO DIFFERENCE" renk={RENK.altin} boyut={36} />
        <Etiket t={t} bas={K(2, "drink a lot of milk")} capa={[720, 850]} konum={[1140, 850]} metin="HEAVY MILK DRINKERS" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "cannot prove")} satirlar={s.meta.baslik!.satirlar} x={1360} y={220} boyut={112} hiza="orta" />
      <Liste t={t} x={1040} y={450} aralik={96} boyut={38} isaret="onay"
        ogeler={[{ bas: K(1, "travels together"), metin: "Shows what travels together" }]} />
      <Liste t={t} x={1040} y={546} boyut={38} isaret="carpi"
        ogeler={[{ bas: K(1, "cannot prove"), metin: "Cannot prove cause", renk: RENK.mercan }]} />
      <div style={{ position: "absolute", left: 1360, top: 700, transform: `translate(-50%, -50%) scale(${sm})`, opacity: am }}>
        <Hap metin="MANY OTHER DIFFERENCES" renk={RENK.altin} boyut={34} />
      </div>
    </>
  );
};

export default S17;
