// Sahne 13 — yayılmış kanserler: yaklaşık %35 daha düşük risk, ama daha az kesin tahmin.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKesin = K(1, "less precise");
  const p = eout(ilerle(t, tKesin, 0.9));
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [20, 40, 1780])}>
        <Etiket t={t} bas={K(0, "tomato sauce")} capa={[270, 650]} konum={[300, 140]} metin="TOMATO SAUCE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cancers") } satirlar={["SPREADING", "CANCERS"]} x={1480} y={190} boyut={104} hiza="orta" />
      <Not t={t} bas={K(0, "beyond the gland")} metin="already spread beyond the gland when found" x={1480} y={380} boyut={30} hiza="orta" genislik={640} />
      <VurguRozet t={t} bas={K(0, "35 percent")} vurgu="–35%" not="lower risk" x={1480} y={490} genislik={440} boyut={150} />
      {/* belirsizlik göstergesi: sayısız, temsili */}
      {p > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: p }}>
          <line x1={1480 - 240 * p} y1={790} x2={1480 + 240 * p} y2={790} stroke={RENK.altin} strokeWidth={8} strokeDasharray="14 10" />
          {[-1, 1].map((k) => <line key={k} x1={1480 + 240 * p * k} y1={765} x2={1480 + 240 * p * k} y2={815} stroke={RENK.altin} strokeWidth={8} />)}
          <circle cx={1480} cy={790} r={18} fill={RENK.lacivert} />
          <text x={1480} y={860} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, fill: RENK.lacivert }}>LESS PRECISE ESTIMATE</text>
          <text x={1480} y={900} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      )}
    </>
  );
};

export default S13;
