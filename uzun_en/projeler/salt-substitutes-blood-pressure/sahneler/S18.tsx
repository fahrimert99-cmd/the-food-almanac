// Sahne 18 — inme geçirmiş katılımcıların takip analizi.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(0, "follow"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "stroke found") - 0.1} capa={[533, 480]} konum={[205, 560]} metin="PRIOR STROKE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "blend")} capa={[1385, 390]} konum={[1665, 270]} metin="THE BLEND" renk={RENK.yesil} />
      </Kamera>
      {/* kaynak hapı sağda: solda baston var */}
      <div style={{ position: "absolute", right: 50, top: 112, opacity: a, display: "flex", alignItems: "center", gap: 14,
        background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />
        {s.meta.etiket}
      </div>
      <VurguRozet t={t} bas={K(0, "15,249")} bitis={K(0, "14") - 0.2} vurgu="15,249" not="participants with a prior stroke" x={950} y={100} genislik={440} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "14")} vurgu="–14%" not="repeat strokes" x={950} y={100} genislik={380} renk={RENK.yesil} />
      <BaslikBlok t={t} bas={K(1, "deaths")} satirlar={["DEATHS", "LOWER TOO"]} x={1870} y={560} boyut={70} hiza="sag" adim={0.5} />
      <VurguRozet t={t} bas={K(1, "top number")} vurgu="≈ –2" not="points, top number" x={1665} y={750} genislik={350} />
    </>
  );
};

export default S18;
