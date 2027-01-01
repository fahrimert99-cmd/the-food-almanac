// Sahne 33 — evdeki karbonatlı su ölçüsü.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMutfak = K(1, "In your kitchen");
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        {/* ölçü kabındaki bozuk yazıyı örten yama */}
        <div style={{ position: "absolute", left: 444, top: 286, width: 186, height: 54,
          background: "radial-gradient(ellipse closest-side, #DDE4E6 0%, #DDE4E6 70%, rgba(221,228,230,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "baking soda")} metin="BAKING SODA" capa={[1040, 850]} konum={[1670, 870]} renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "water")} metin="WATER" capa={[520, 620]} konum={[240, 520]} renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "far longer")} bitis={tMutfak - 0.2} metin="FAR LONGER" x={1420} y={230} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "quick swish")} bitis={tMutfak - 0.2} metin="than a quick swish" x={1420} y={310} boyut={40} hiza="orta" />
      <Baslik t={t} bas={tMutfak} metin="KITCHEN STRENGTH" x={1420} y={170} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "1 teaspoon")} vurgu="1 TSP" not="baking soda" x={1220} y={240} genislik={340} boyut={96} />
      <VurguRozet t={t} bas={K(1, "2 cups")} vurgu="2 CUPS" not="water" x={1600} y={240} genislik={340} boyut={96} renk={RENK.koyuYesil} />
    </AbsoluteFill>
  );
};

export default S33;
