// Sahne 39 — 60 yaş üstü: yaşa özel büyük çalışma bulunamadı; kalp sağlığı yaşam tarzı ve lif.
import React from "react";
import { Baslik, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// x,y = merkez
const PopHap: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})`, whiteSpace: "nowrap" }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1840])} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "Age")} metin={b.satirlar[0]} x={1550} y={190} boyut={130} hiza="orta" />
      <PopHap t={t} bas={K(1, "mixed adults")} metin="TRIALS MIXED MANY AGES" renk={RENK.lacivert} x={1550} y={340} boyut={32} />
      <Not t={t} bas={K(1, "didn't find")} metin={b.not!} x={1550} y={400} hiza="orta" boyut={32} genislik={620} />
      <PopHap t={t} bas={K(2, "heart healthy")} metin="HEART-HEALTHY LIFESTYLE" renk={RENK.mercan} x={1550} y={620} boyut={32} />
      <Not t={t} bas={K(2, "first")} metin="comes first at every age" x={1550} y={665} hiza="orta" boyut={32} genislik={620} />
      <PopHap t={t} bas={K(2, "fiber is")} metin="FIBER: ONE PIECE" renk={RENK.yesil} x={1550} y={800} boyut={32} />
    </>
  );
};

export default S39;
