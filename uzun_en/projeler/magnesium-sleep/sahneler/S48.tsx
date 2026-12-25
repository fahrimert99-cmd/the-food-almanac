// Sahne 48 — bazı ilaçlar magnezyumdan uzak alınmalı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tB = K(1, "Osteoporosis");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 10, 1840])}>
        {/* saat kadranındaki sahte yazıyı kapat */}
        <div style={{ position: "absolute", left: 694, top: 270, width: 100, height: 32, borderRadius: "50%",
          background: "radial-gradient(closest-side, #e9e4cf 72%, rgba(233,228,207,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "medicines")} bitis={tB} capa={[560, 800]} konum={[1060, 860]} metin="MEDICINES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "alendronate")} capa={[560, 800]} konum={[1060, 880]} metin="ALENDRONATE" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "space")} bitis={tB - 0.35} metin="NEED SPACE FROM MAGNESIUM" x={1560} y={430} boyut={34} hiza="orta" genislik={520} agirlik={800} />
      <BaslikBlok t={t} bas={tB} satirlar={b.satirlar} x={1560} y={260} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "two hours")} vurgu={b.vurgu!} not={b.not} x={1560} y={420} genislik={500} boyut={120} />
      <Not t={t} bas={K(1, "Osteoporosis pills") + 0.6} metin="osteoporosis pills" x={1560} y={700} hiza="orta" genislik={500} />
    </>
  );
};

export default S48;
