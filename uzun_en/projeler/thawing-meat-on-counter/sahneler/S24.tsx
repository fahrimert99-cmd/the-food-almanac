// Sahne 24 — ılık buzdolabında kebap; buzdolabı 40°F ya da daha soğuk olmalı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, kagit } from "../kutuphane";

// Kadrandaki bozuk rakamları örten temiz kadran (görsel koordinatı)
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <circle cx={859} cy={370} r={69} fill="#F8F6EE" stroke={RENK.murekkep} strokeWidth={2.5} />
    {Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2, r = i % 3 === 0 ? 50 : 57;
      return <line key={i} x1={859 + Math.cos(a) * r} y1={370 + Math.sin(a) * r} x2={859 + Math.cos(a) * 63} y2={370 + Math.sin(a) * 63}
        stroke={RENK.murekkep} strokeWidth={i % 3 === 0 ? 3 : 1.5} />;
    })}
    <line x1={859} y1={370} x2={872} y2={322} stroke={RENK.murekkep} strokeWidth={5} strokeLinecap="round" />
    <circle cx={859} cy={370} r={7} fill={RENK.murekkep} />
  </svg>
);

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const gec = K(2, "Your refrigerator") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 24, 1780])}>
        <Kadran />
        <Etiket t={t} bas={K(1, "kebabs")} metin="STORED KEBABS" capa={[420, 640]} konum={[1330, 700]} renk={RENK.mercan} bitis={gec} />
        <Etiket t={t} bas={K(3, "thermometer")} metin="APPLIANCE THERMOMETER" capa={[900, 430]} konum={[1400, 760]} renk={RENK.yesil} />
      </Kamera>
      <Not t={t} bas={K(0, "second lesson")} metin="A SECOND LESSON" x={1500} y={150} hiza="orta" genislik={700} agirlik={800}
        renk={RENK.altin} />
      <VurguRozet t={t} bas={K(1, "54 degrees")} vurgu="≈54°F" not="warm refrigerator" x={1500} y={230} renk={RENK.mercan}
        genislik={460} bitis={gec} />
      <Not t={t} bas={K(1, "Salmonella grew")} metin="Salmonella grew substantially" x={1500} y={460} hiza="orta" genislik={700}
        agirlik={800} bitis={gec} />
      <BaslikBlok t={t} bas={K(2, "Your refrigerator")} satirlar={b.satirlar} x={1500} y={290} boyut={92} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "40 degrees")} vurgu={b.vurgu!} not="40°F or colder" x={1500} y={460} renk={RENK.yesil}
        genislik={420} />
    </>
  );
};

export default S24;
