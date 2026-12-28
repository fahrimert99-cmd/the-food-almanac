// Sahne 12 — grafik: kahveyle emilim azalması (suya göre).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, Ikon, Not, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const t36 = K(0, "36"), t27 = K(0, "27"), tGec = K(1, "delayed");
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.3} metin="LESS MEDICINE ABSORBED" x={160} y={180} boyut={84} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 164, top: 250, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <Not t={t} bas={K(0, "water")} metin="compared with water" x={164} y={310} boyut={30} renk={RENK.altin} agirlik={800} />
      <CubukGrafik t={t} bas={t36 - 0.3} x={220} y={470} w={920} h={340} maks={40} cubuklar={[
        { etiket: "Patients", deger: 36, metin: "−36%", renk: RENK.mercan, bas: t36 - 0.1 },
        { etiket: "Volunteers", deger: 27, metin: "−27%", renk: RENK.altin, bas: t27 - 0.1 },
      ]} />
      <Ikon t={t} bas={tGec} ad="saat" x={1520} y={440} boyut={150} zemin={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "more than")} vurgu="30+ MIN" not="later peak" x={1520} y={550} genislik={460} renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 916, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S12;
