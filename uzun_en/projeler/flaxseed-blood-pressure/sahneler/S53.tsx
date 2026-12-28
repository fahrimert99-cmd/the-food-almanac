// Sahne 53 — taze tut: hava almaz kap, buzdolabı, bozulma belirtileri.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1850])}>
        {/* yumurta kutusundaki sahte yazıyı ört */}
        <div style={{ position: "absolute", left: 55, top: 615, width: 240, height: 115, transform: "rotate(-8deg)",
          background: "radial-gradient(ellipse, #d8cfbf 0%, #d8cfbf 58%, rgba(216,207,191,0) 74%)" }} />
        <Etiket t={t} bas={K(1, "airtight")} capa={[700, 300]} konum={[1420, 470]} metin="AIRTIGHT JAR" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "fridge")} capa={[1140, 690]} konum={[1440, 570]} metin="FRIDGE OR FREEZER" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "keep")} satirlar={s.meta.baslik!.satirlar} x={1290} y={260} boyut={120} />
      <Not t={t} bas={K(2, "sour")} metin="IT HAS TURNED IF YOU NOTICE:" x={1290} y={680} boyut={30} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1290} y={750} aralik={84} boyut={34} genislik={580} isaret="carpi" ogeler={[
        { bas: K(2, "sour"), metin: "SOUR SMELL", renk: RENK.mercan },
        { bas: K(2, "bitter"), metin: "BITTER TASTE", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S53;
