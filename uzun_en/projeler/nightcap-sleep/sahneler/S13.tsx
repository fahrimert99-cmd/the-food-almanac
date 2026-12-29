// Sahne 13 — 2025 analizi: 27 çalışma; soru: uykuyu değiştirmek için ne kadar alkol gerekir?
import React from "react";
import { AbsoluteFill, BaslikBlok, Img, KaynakEtiketi, Not, RENK, SP, VurguRozet, einout, ilerle, kelimeZamani, staticFile } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = 1 + 0.05 * einout(ilerle(t, 0, s.sure + 0.7));
  const tSoru = K(1, "how much");
  const maske = "radial-gradient(ellipse 56% 56% at 50% 50%, #000 76%, transparent 90%)";
  return (
    <AbsoluteFill style={{ background: RENK.kagit }}>
      {/* görsel sola küçültülür; sağ taraf yazıya kalır */}
      <Img src={staticFile("img/tam/13.jpg")} style={{ position: "absolute", left: -40, top: 190, width: 1344, height: 756,
        transform: `scale(${z})`, mixBlendMode: "multiply", WebkitMaskImage: maske, maskImage: maske }} />
      <VurguRozet t={t} bas={K(0, "2025") - 0.1} vurgu="2025" not="newer analysis" x={1550} y={130} genislik={440} bitis={tSoru - 0.2} />
      <VurguRozet t={t} bas={K(0, "27") - 0.1} vurgu="27" not="studies pooled" x={1550} y={390} genislik={440} boyut={140} renk={RENK.koyuYesil}
        bitis={tSoru - 0.2} />
      <Not t={t} bas={K(0, "healthy adults") - 0.1} metin="Healthy adults" x={1550} y={690} hiza="orta" boyut={40} agirlik={800} genislik={500}
        bitis={tSoru - 0.2} />
      <BaslikBlok t={t} bas={tSoru - 0.1} satirlar={["HOW MUCH", "CHANGES", "SLEEP?"]} x={1550} y={300} boyut={120} hiza="orta" />
      <Not t={t} bas={K(1, "surprising") - 0.1} metin="The answer was surprising" x={1550} y={710} hiza="orta" boyut={38} genislik={600} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </AbsoluteFill>
  );
};

export default S13;
