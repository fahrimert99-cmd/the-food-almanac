// Sahne 21 — peynir solda; üstten aşağı inen derinlik bölgesi, sağda başlık ve 0.6 inç rozeti.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDerin = K(1, "as deep as");
  const pUst = eout(ilerle(t, K(0, "near the top"), 0.6));
  const pD = einout(ilerle(t, tDerin, 1.4));
  const h = 80 + 190 * pD;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="derin21" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={RENK.mercan} stopOpacity={0.75} />
              <stop offset="1" stopColor={RENK.mercan} stopOpacity={0.12} />
            </linearGradient>
          </defs>
          {/* kesit yüzü: eğimli üst kenarın altında */}
          <polygon points={`482,316 758,200 760,${200 + h} 482,${316 + h}`} fill="url(#derin21)" opacity={pUst} />
          <line x1={482} y1={316 + h} x2={760} y2={200 + h} stroke={RENK.mercan} strokeWidth={5} strokeDasharray="14 10" opacity={pD} />
        </svg>
        <Etiket t={t} bas={K(0, "highest levels")} capa={[640, 290]} konum={[1010, 200]} metin="HIGHEST NEAR TOP" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "depending")} satirlar={s.meta.baslik!.satirlar} x={1100} y={440} boyut={110} />
      <VurguRozet t={t} bas={K(1, "six tenths")} vurgu="≈ 0.6 INCH" not="deepest in this cheese test" x={1340} y={650} genislik={480} />
      <div style={{ position: "absolute", left: 920, top: 880, opacity: pD, fontFamily: INTER, fontWeight: 800, fontSize: 22,
        letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S21;
