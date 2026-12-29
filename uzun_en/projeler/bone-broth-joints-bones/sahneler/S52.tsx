// Sahne 52 — özet 1: az kalsiyum, kolajen yapı taşları tencereden tencereye değişir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(0, "Bone broth")} capa={[560, 720]} konum={[260, 860]} metin="BONE BROTH" renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "weak source")} satirlar={["WEAK CALCIUM", "SOURCE"]} x={70} y={200} boyut={72} />
      <VurguRozet t={t} bas={K(0, "under")} vurgu="<5%" not="of a day's calcium per serving" x={1610} y={150} genislik={420} />
      <BaslikBlok t={t} bas={K(1, "collagen")} satirlar={["COLLAGEN", "VARIES WIDELY"]} x={70} y={400} boyut={62}
        renkler={[RENK.lacivert, RENK.mercan]} />
      <VurguRozet t={t} bas={K(1, "from pot")} vurgu="POT TO POT" x={1610} y={390} genislik={420} boyut={64} renk={RENK.mercan} />
    </>
  );
};

export default S52;
