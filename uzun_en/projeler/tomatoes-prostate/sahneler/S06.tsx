// Sahne 6 — likopen yağda çözünür, suda değil.
import React from "react";
import { Etiket, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [100, 70, 1720])}>
        {/* havada asılı damla çubuğu kâğıt rengiyle örtülür */}
        <div style={{ position: "absolute", left: 1090, top: 20, width: 280, height: 360,
          background: "radial-gradient(ellipse closest-side, rgb(250,248,236) 0%, rgb(250,248,236) 80%, rgba(250,248,236,0) 100%)" }} />
        <Parcaciklar t={t} bas={K(0, "dissolves")} kaynak={[750, 700]} hedef={[1180, 710]} adet={36} aralik={0.14} omur={1.8}
          yayilma={120} hedefYayilma={130} kavis={-260} renk={RENK.mercan} boyut={8} tohum="lik" />
        <Etiket t={t} bas={K(0, "Lycopene")} capa={[650, 720]} konum={[380, 560]} metin="LYCOPENE" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(0, "fat")} capa={[1290, 700]} konum={[1590, 560]} metin="FAT" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "fat")} vurgu="IN FAT ✓" not="lycopene dissolves" x={1400} y={150} boyut={78} renk={RENK.koyuYesil} genislik={420} />
      <VurguRozet t={t} bas={K(0, "not in water")} vurgu="IN WATER ✕" x={520} y={150} boyut={78} renk={RENK.mercan} genislik={460} />
      <Not t={t} bas={K(1, "kitchen") - 0.1} metin="KEEP IN MIND → THE KITCHEN" x={960} y={88} boyut={32} hiza="orta" agirlik={800}
        renk={RENK.altin} />
    </>
  );
};

export default S06;
