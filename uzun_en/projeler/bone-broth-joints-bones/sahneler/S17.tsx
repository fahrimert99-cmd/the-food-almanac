// Sahne 17 — tarifler arası büyük fark: sağda başlık ve etkenler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        {/* sürahideki sahte yazı cam rengiyle örtülür */}
        <div style={{ position: "absolute", left: 325, top: 540, width: 110, height: 58,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #cbd6d9 0%, #cbd6d9 70%, rgba(203,214,217,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "café broths")} bitis={K(2, "very different")} capa={[1035, 520]} konum={[1150, 250]} metin="CAFÉ: HIGHEST" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "very different")} capa={[900, 640]} konum={[1140, 250]} metin="VERY DIFFERENT" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "swings")} satirlar={b.satirlar} x={1360} y={230} boyut={104} />
      <Liste t={t} x={1370} y={460} boyut={38} aralik={90} isaret="nokta" genislik={500} ogeler={[
        { bas: K(1, "Bones"), metin: "BONES" },
        { bas: K(1, "water"), metin: "WATER" },
        { bas: K(1, "simmering time"), metin: "SIMMERING TIME" },
        { bas: K(1, "the cook"), metin: "THE COOK" },
      ]} />
      <Not t={t} bas={K(2, "homemade broth")} metin="One homemade broth is not another" x={1370} y={840} boyut={32} genislik={500} />
    </>
  );
};

export default S17;
