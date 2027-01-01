// Sahne 54 — adım 5: temiz havluyla kurula, kesilmişleri 40°F veya altında sakla, termometreyle kontrol et.
import React from "react";
import {
  BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, ilerle, kameraYolu, kelimeZamani,
} from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const termo = K(2, "thermometer");
  // temiz termometre kadranı: görseldeki bozuk rakamlı saati baştan örter
  const ibre = -40 - 50 * ilerle(t, termo, 1.2);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={1487} cy={901} r={87} fill="#F8F5EC" stroke="#3a3632" strokeWidth={3} />
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1={1487} y1={901 - 80} x2={1487} y2={901 - (i % 3 ? 70 : 62)} stroke="#3a3632"
              strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 15} 1487 901)`} />
          ))}
          <line x1={1487} y1={915} x2={1487} y2={845} stroke={RENK.mercan} strokeWidth={6} strokeLinecap="round"
            transform={`rotate(${ibre} 1487 901)`} />
          <circle cx={1487} cy={901} r={9} fill="#3a3632" />
        </svg>
        <Etiket t={t} bas={K(1, "cut produce")} renk={RENK.lacivert} capa={[950, 470]} konum={[950, 110]} metin="CUT PRODUCE" />
        <Etiket t={t} bas={termo} renk={RENK.lacivert} capa={[1395, 910]} konum={[1020, 872]} metin="FRIDGE THERMOMETER" />
      </Kamera>
      <KaynakEtiketi t={t} metin="STEP 5" />
      <BaslikBlok t={t} bas={K(1, "dry everything")} satirlar={["DRY WITH A CLEAN TOWEL"]} x={960} y={100} boyut={70}
        hiza="orta" bitis={K(1, "refrigerate") - 0.15} />
      <VurguRozet t={t} bas={K(1, "40")} vurgu="≤ 40°F" not="refrigerate cut produce" x={1745} y={250} boyut={80} genislik={310} />
    </>
  );
};

export default S54;
