// Sahne 1 — açılış uyarısı: kavanoz ve terazi solda, sağda yaş, miktar ve kalp ritmi.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const EKG = "M 1300 850 L 1420 850 L 1445 825 L 1470 850 L 1495 850 L 1520 765 L 1550 915 L 1575 850 L 1640 850 L 1660 815 L 1680 850 L 1700 850 L 1715 790 L 1740 880 L 1760 850 L 1830 850";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRitim = K(0, "heart rhythm");
  const p = eout(ilerle(t, tRitim, 1.0));
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1830])}>
        {/* görselin sağ kenarındaki keskin birleşimi yumuşat */}
        <div style={{ position: "absolute", left: 1040, top: 790, width: 170, height: 290,
          background: "linear-gradient(to right, rgba(249,247,238,0), rgba(249,247,238,1) 96%)" }} />
        <div style={{ position: "absolute", left: 1192, top: 0, width: 16, height: 790,
          background: "linear-gradient(to right, rgba(249,247,238,0), rgba(249,247,238,1) 90%)" }} />
        <Etiket t={t} bas={K(0, "black licorice")} capa={[450, 690]} konum={[250, 300]} metin="BLACK LICORICE" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "FDA")} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(0, "40")} vurgu="40+" not="years old or older" x={1560} y={140} genislik={380} />
      <BaslikBlok t={t} bas={K(0, "2 ounces")} satirlar={s.meta.baslik!.satirlar} x={1560} y={440} boyut={112} hiza="orta" />
      <Not t={t} bas={K(0, "two weeks")} metin="for two weeks" x={1560} y={645} boyut={40} hiza="orta" agirlik={800} />
      {p > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={EKG} fill="none" stroke={RENK.mercan} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
          <text x={1565} y={940} textAnchor="middle" opacity={p}
            style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, fill: RENK.lacivert }}>HEART RHYTHM</text>
        </svg>
      )}
    </>
  );
};

export default S01;
