import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        {/* sürahideki bozuk rakamları cam/su rengiyle ört */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <filter id="s44y" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
          <g filter="url(#s44y)">
            <rect x={740} y={542} width={57} height={55} rx={8} fill="#EEF1EB" />
            <rect x={742} y={592} width={50} height={36} rx={8} fill="#D3E0E0" />
            <rect x={754} y={668} width={56} height={136} rx={12} fill="#D6E5E5" />
          </g>
          <path d="M737 568 Q766 591 801 594" fill="none" stroke="#2A2622" strokeWidth={3} strokeLinecap="round" />
        </svg>
        <Etiket t={t} bas={K(2, "sponges")} capa={[660, 775]} konum={[200, 640]} metin="FRESH SPONGE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "dishcloths")} capa={[1150, 830]} konum={[1610, 925]} metin="FRESH CLOTH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "Rinse")} capa={[1180, 470]} konum={[830, 420]} metin="RINSE AND DRY" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: eout(ilerle(t, K(0, "Every few months"), 0.5)) }}>
        <Hap renk={RENK.altin} metin="EVERY FEW MONTHS" style={{ position: "absolute", left: 130, top: 90 }} />
      </div>
      <VurguRozet t={t} bas={K(0, "one tablespoon")} vurgu="1 TBSP" not="baking soda" x={290} y={180} genislik={300} boyut={84} />
      <VurguRozet t={t} bas={K(0, "quart")} vurgu="1 QUART" not="water" x={610} y={180} genislik={300} boyut={84} renk={RENK.lacivert} />
    </>
  );
};

export default S44;
