// Sahne 31 — yatak, tabak, saat: 3 saatten az ile 4 saat ve üzeri; yaklaşık 7 kat olasılık.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tDort = K(0, "four hours");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        {/* saatteki bozuk 9 ve 3 rakamları çizgi işaretiyle değiştirilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={783} cy={419} rx={18} ry={20} fill="#F8F6EE" />
          <ellipse cx={939} cy={406} rx={19} ry={20} fill="#F8F6EE" />
          <line x1={772} y1={419} x2={792} y2={418} stroke={RENK.murekkep} strokeWidth={5} />
          <line x1={929} y1={406} x2={949} y2={405} stroke={RENK.murekkep} strokeWidth={5} />
        </svg>
        <Etiket t={t} bas={K(0, "bed")} bitis={K(0, "went")} capa={[500, 850]} konum={[1130, 900]} metin="BEDTIME" renk={RENK.lacivert} boyut={28} />
        <Etiket t={t} bas={K(0, "dinner")} bitis={K(0, "went")} capa={[420, 260]} konum={[800, 170]} metin="DINNER" renk={RENK.altin} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "less than three")} satirlar={b.satirlar} x={1480} y={170} boyut={120} hiza="orta" />
      <Not t={t} bas={tDort} metin="compared with 4 hours or more" x={1480} y={390} hiza="orta" genislik={640} boyut={36} />
      <VurguRozet t={t} bas={K(0, "seven times")} vurgu={`≈ ${b.vurgu}`} not={b.not} x={1480} y={500} genislik={520} boyut={150} />
    </>
  );
};

export default S31;
