// Sahne 12 — tuz miktarını damak belirler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        {/* bıçaktaki sahte yazı metal rengiyle örtülür */}
        <div style={{ position: "absolute", left: 1370, top: 716, width: 90, height: 40, borderRadius: "50%", transform: "rotate(24deg)",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #C9C9C6 0%, #C9C9C6 65%, rgba(201,201,198,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "sprinkle")} bitis={son} capa={[930, 450]} konum={[430, 500]} metin="YOUR PINCH" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "just as salty")} bitis={son} satirlar={["SAME", "SALTY TASTE"]} x={90} y={150} boyut={96} />
      <Not t={t} bas={K(0, "same sodium")} bitis={son} metin="→ much the same sodium" x={94} y={325} boyut={40} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "Taste")} satirlar={["TASTE OFTEN", "DECIDES"]} x={90} y={170} boyut={100} />
      <Not t={t} bas={K(1, "not the color")} metin="not the color of the salt" x={94} y={350} boyut={38} />
      <Not t={t} bas={K(1, "how much")} metin="how much you use" x={94} y={410} boyut={38} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S12;
