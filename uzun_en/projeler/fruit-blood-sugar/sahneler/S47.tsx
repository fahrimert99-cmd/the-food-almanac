// Sahne 47 — gıda, ilaç değil. Görselin sağındaki düz beyaz şerit kırpılarak kart içinde gösterilir.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, GorselKart, Not, RENK, SP, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 40% 50%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <GorselKart t={t} bas={0} gorsel="tam/47" kirp={[20, 210, 1180, 1000]} x={620} y={505} w={1040} h={708} aci={-1} />
      <Etiket t={t} bas={K(1, "Blueberries")} capa={[430, 420]} konum={[360, 190]} metin="A FINE FOOD" renk={RENK.yesil} />
      <Etiket t={t} bas={K(1, "not a medicine")} capa={[985, 580]} konum={[960, 320]} metin="NOT A MEDICINE" renk={RENK.mercan} />
      <Not t={t} bas={K(0, "treat or reverse")} metin="No fruit has been shown to treat or reverse diabetes." x={1540} y={610} boyut={40} hiza="orta" genislik={560} />
      {b.satirlar.map((m, k) => (
        <Baslik key={m} t={t} bas={K(0, "No fruit") + k * 0.18} metin={m} x={1540} y={340 + k * 122} boyut={108} hiza="orta"
          renk={k ? RENK.mercan : RENK.lacivert} />
      ))}
    </AbsoluteFill>
  );
};

export default S47;
