// Liste sürüyor: her ilaç grubu kendi nesnesinin üstünde, riski altında.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        {/* cihazın üstündeki bozuk yazı gövde rengiyle örtülür */}
        <div style={{ position: "absolute", left: 834, top: 313, width: 86, height: 28,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgb(173,177,155) 0%, rgb(173,177,155) 72%, rgba(173,177,155,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "blood pressure")} capa={[400, 520]} konum={[300, 200]} metin="BLOOD PRESSURE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "dizziness")} capa={[300, 720]} konum={[560, 900]} metin="DIZZINESS, FAINTING" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "diabetes")} capa={[830, 420]} konum={[850, 200]} metin="DIABETES" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "too low")} capa={[830, 740]} konum={[960, 900]} metin="SUGAR TOO LOW" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "Warfarin")} capa={[1180, 510]} konum={[1110, 290]} metin="WARFARIN · ASPIRIN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "bleeding")} capa={[1120, 780]} konum={[1400, 900]} metin="BLEEDING RISK" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "list")} bitis={K(1, "blood") - 0.15} metin="THE LIST GOES ON" x={960} y={130} boyut={92} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S41;
