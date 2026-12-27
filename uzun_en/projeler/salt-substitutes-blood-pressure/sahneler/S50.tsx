// Sahne 50 — nerede denenir, sonra tuzu azaltan lezzetler.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = s.cumleler[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 60, 1760])}>
        {/* görselin sağındaki dikiş izi kâğıt rengiyle yumuşatılır */}
        <div style={{ position: "absolute", left: 1170, top: 0, width: 750, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 90px)` }} />
        <Etiket t={t} bas={K(1, "Lemon")} capa={[540, 370]} konum={[520, 190]} metin="LEMON" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "garlic")} capa={[330, 710]} konum={[230, 900]} metin="GARLIC" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "pepper")} capa={[550, 815]} konum={[700, 920]} metin="PEPPER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "herbs")} capa={[1020, 400]} konum={[1180, 260]} metin="HERBS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={0.1} bitis={gec} metin="TRY IT FIRST IN" x={1280} y={260} boyut={72} renk={RENK.lacivert} />
      <Liste t={t} isaret="onay" x={1290} y={350} aralik={100} boyut={44} genislik={580} ogeler={[
        { bas: K(0, "soups"), metin: "SOUPS", bitis: gec },
        { bas: K(0, "stews"), metin: "STEWS", bitis: gec },
        { bas: K(0, "vegetables"), metin: "VEGETABLES", bitis: gec },
      ]} />
      <Not t={t} bas={K(0, "usual small amounts")} bitis={gec} metin="In your usual small amounts" x={1290} y={680} boyut={34} agirlik={800} />
      <Baslik t={t} bas={gec + 0.2} metin="ADD FLAVOR" x={1840} y={420} boyut={112} renk={RENK.koyuYesil} hiza="sag" />
      <Not t={t} bas={K(1, "use less")} metin="Use less of any salt" x={1840} y={510} hiza="sag" boyut={42} agirlik={800} />
    </>
  );
};

export default S50;
