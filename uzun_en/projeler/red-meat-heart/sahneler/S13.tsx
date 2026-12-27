import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, Hap, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// İlişki, kanıt değil: karıştırıcı alışkanlıklar nesnelerin üstünde
const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [ust, alt] = s.meta.baslik!.satirlar;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(1, "a lot of meat")} capa={[760, 420]} konum={[1000, 330]} metin="MORE MEAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "smoke more")} capa={[1140, 700]} konum={[1350, 600]} metin="SMOKE MORE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "move less")} capa={[560, 130]} konum={[900, 100]} metin="MOVE LESS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "fewer vegetables")} capa={[170, 750]} konum={[270, 540]} metin="FEWER VEGETABLES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "links")} metin={ust} x={1860} y={220} boyut={104} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "not proof")} metin={alt} x={1860} y={340} boyut={104} hiza="sag" renk={RENK.koyuYesil} />
      {[{ bas: K(2, "Researchers adjust"), metin: "RESEARCHERS ADJUST", renk: RENK.yesil, y: 770 },
        { bas: K(2, "no adjustment"), metin: "NEVER PERFECTLY", renk: RENK.mercan, y: 860 }].map((o) => (
        <Hap key={o.y} metin={o.metin} renk={o.renk} boyut={30}
          style={{ position: "absolute", right: 60, top: o.y, opacity: eout(ilerle(t, o.bas, 0.5)) }} />
      ))}
    </>
  );
};
export default S13;
