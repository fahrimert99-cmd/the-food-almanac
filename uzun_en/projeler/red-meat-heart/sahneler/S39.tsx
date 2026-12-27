// Sahne 39 — doymuş yağ sınırı: terazi solda, sayılar sağda.
import React from "react";
import { BaslikBlok, Baslik, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tGun = K(2, "2,000"), t22 = K(2, "22");
  const aGun = eout(ilerle(t, tGun, 0.5));
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1810])}>
        <Etiket t={t} bas={K(1, "Saturated fat")} capa={[300, 500]} konum={[190, 120]} metin="SATURATED FAT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "one firm limit")} bitis={K(1, "Saturated") - 0.1} metin="ONE FIRM LIMIT" x={1460} y={420} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "one firm limit") + 0.2} bitis={K(1, "Saturated") - 0.1} metin="both guidelines" x={1460} y={500} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "Saturated")} satirlar={b.satirlar} x={1460} y={190} boyut={90} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "10")} vurgu={b.vurgu!} not={b.not} x={1460} y={290} genislik={520} boyut={150} />
      {aGun > 0 && (
        <div style={{ position: "absolute", left: 1460, top: 640, transform: `translate(-50%, ${(1 - aGun) * 14}px)`, opacity: aGun * sol(t, 1e9),
          fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`,
          borderRadius: 999, padding: "12px 34px", whiteSpace: "nowrap" }}>2,000 CALORIE DAY</div>
      )}
      <VurguRozet t={t} bas={t22} vurgu="≈ 22 g" not="saturated fat" x={1460} y={745} genislik={420} boyut={96} renk={RENK.koyuYesil} />
    </>
  );
};

export default S39;
