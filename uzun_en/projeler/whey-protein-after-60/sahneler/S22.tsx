import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        {/* kovadaki bozuk yazı: temiz etiket */}
        <div style={{ position: "absolute", left: 851, top: 719, width: 178, height: 168, background: "#F5F2EA",
          border: "3px solid #3A3A40", borderRadius: "6px 6px 30px 30px", boxSizing: "border-box", display: "flex",
          alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 48, color: "#2A2A30" }}>WHEY</div>
        <Etiket t={t} bas={K(0, "frail")} capa={[370, 300]} konum={[380, 110]} renk={RENK.koyuYesil} metin="FRAIL OR SARCOPENIA" />
        <Etiket t={t} bas={K(1, "Healthy")} capa={[870, 280]} konum={[900, 110]} renk={RENK.koyuYesil} metin="HEALTHY" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "gained")} satirlar={s.meta.baslik!.satirlar} x={1500} y={230} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "lean")} vurgu="LEAN MASS ↑" not="frail or sarcopenia, with whey" x={1500} y={460} genislik={560} boyut={80} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(1, "did not")} vurgu="NO GAIN" not="healthy older people" x={1500} y={700} genislik={560} boyut={80} renk={RENK.mercan} />
    </>
  );
};
export default S22;
