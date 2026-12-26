// Sahne 9 — karaciğer ve bağırsak: safra asidi döngüsü.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Parcaciklar, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAkis = K(1, "cholesterol"), tDon = K(2, "recycled");
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 30, 1800])}>
        {/* sol alttaki başıboş çizgi */}
        <div style={{ position: "absolute", left: 574, top: 684, width: 56, height: 28,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "liver")} capa={[640, 380]} konum={[260, 450]} metin="LIVER" renk={RENK.koyuYesil} />
        <Parcaciklar t={t} bas={K(2, "that bile")} kaynak={[960, 720]} hedef={[900, 340]} kavis={-60} adet={20} aralik={0.1} boyut={8} tohum="safra" />
        <Etiket t={t} bas={K(2, "bile")} capa={[1090, 760]} konum={[1560, 910]} metin="SMALL INTESTINE" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "gel")} bitis={K(1, "liver") - 0.1} metin="WHY A GEL?" x={70} y={230} boyut={84} renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={900} y={100} boyut={30} numarali={false} adimlar={[
        { bas: tAkis, metin: "CHOLESTEROL", renk: RENK.altin },
        { bas: K(1, "bile"), metin: "BILE ACIDS", renk: RENK.koyuYesil },
        { bas: K(1, "digest"), metin: "FAT DIGESTION", renk: RENK.yesil },
      ]} />
      <Baslik t={t} bas={tDon - 0.05} metin="RECYCLED" x={1860} y={300} boyut={90} hiza="sag" renk={RENK.koyuYesil} />
    </>
  );
};

export default S09;
