// Sahne 51 — böbrek, kalp yetmezliği, özel diyet: önce sor.
import React from "react";
import { Baslik, Hap, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const [sc, al] = pop(t, K(0, "ask your doctor"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 8, 1890], [0, 35, 1790])}>
        {/* masanın sert dikey kesiği ve başıboş çizgi kâğıda eritilir */}
        <div style={{ position: "absolute", left: 870, top: 0, width: 140, height: 1080,
          background: "linear-gradient(to right, rgba(249,248,242,0) 0%, #F9F8F2 84%, #F9F8F2 90%, rgba(249,248,242,0) 100%)" }} />
        <div style={{ position: "absolute", left: 790, top: 310, width: 220, height: 110,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #F9F8F2 0%, #F9F8F2 76%, rgba(249,248,242,0) 100%)" }} />
      </Kamera>
      <Baslik t={t} bas={0.2} metin={b.satirlar[0]} x={1440} y={200} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <Liste t={t} x={1190} y={330} aralik={104} boyut={42} isaret="nokta" ogeler={[
        { bas: K(0, "kidney disease"), metin: "KIDNEY DISEASE", renk: RENK.altin },
        { bas: K(0, "heart failure"), metin: "HEART FAILURE", renk: RENK.altin },
        { bas: K(0, "prescribed diet"), metin: "PRESCRIBED DIET", renk: RENK.altin },
      ]} />
      <div style={{ position: "absolute", left: 1440, top: 710, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="DOCTOR OR DIETITIAN" renk={RENK.yesil} boyut={38} />
      </div>
      <Not t={t} bas={K(0, "which swaps fit")} metin={b.not!} x={1440} y={790} hiza="orta" boyut={36} genislik={700} />
    </>
  );
};

export default S51;
