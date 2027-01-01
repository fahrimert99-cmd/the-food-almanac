// Sahne 39
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [30, 40, 1800])}>
        {/* kadrandaki anlamsız yazı örtülür */}
        <div style={{ position: "absolute", left: 1066, top: 793, width: 70, height: 30, borderRadius: "50%",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #FBF9F4 0%, #FBF9F4 70%, rgba(251,249,244,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "three to four pound")} bitis={K(1, "For a whole")} capa={[945, 900]} konum={[1330, 900]} metin="3–4 LB PACKAGE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "whole turkey")} capa={[560, 520]} konum={[240, 130]} metin="WHOLE TURKEY" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "two to three")} vurgu="2–3 HR" not="may thaw in cold water" x={1540} y={130} boyut={96} genislik={440} />
      <VurguRozet t={t} bas={K(1, "30 minutes")} vurgu="30 MIN" not="per pound, whole turkey" x={1540} y={400} boyut={96} genislik={440} renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={K(2, "Then cook")} satirlar={b.satirlar} x={1540} y={720} boyut={110} hiza="orta" renkler={[RENK.lacivert, RENK.mercan]} />
    </>
  );
};

export default S39;
