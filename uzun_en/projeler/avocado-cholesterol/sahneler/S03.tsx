// Sahne 3 — tost ve avokado; görsel sola kaydırıldı, sağda soru.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Ikon, Kamera, RENK, SP, ilerle, kagit, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = ilerle(t, 0, s.sure + 0.7);
  return (
    <AbsoluteFill style={{ backgroundColor: "#F6F6EC" }}>
      <Kamera gorsel="tam/03" pencere={[230 + 25 * z, 10 * z, 1920 - 40 * z]} sinirla={false}>
        <Etiket t={t} bas={K(0, "avocado")} capa={[1150, 520]} konum={[1210, 180]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      {/* görsel kenarındaki dikişi yumuşat */}
      <div style={{ position: "absolute", left: 1620, top: 0, bottom: 0, width: 130,
        background: `linear-gradient(to right, ${kagit(0)}, ${kagit(0.8)} 50%, ${kagit(0)})` }} />
      <Ikon t={t} bas={K(0, "which swap")} ad="soru" x={1620} y={300} boyut={140} zemin={RENK.altin} />
      <Baslik t={t} bas={K(0, "which swap")} metin="WHICH SWAP" x={1620} y={480} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "count")} metin="MAKES IT" x={1620} y={600} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "count") + 0.15} metin="COUNT?" x={1620} y={720} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
    </AbsoluteFill>
  );
};

export default S03;
