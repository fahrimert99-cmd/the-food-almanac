// Sahne 36 — sınır: kan örneğinde kolesterol ölçüldü, kalp krizi/inme sonucu değil.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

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

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "blood samples")} capa={[1010, 620]} konum={[900, 200]} metin="BLOOD SAMPLES" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cholesterol")} satirlar={[b.satirlar[0]]} x={1510} y={190} boyut={96} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "didn't show")} satirlar={[b.satirlar[1]]} x={1510} y={300} boyut={96} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "prevents")} metin="Not shown for psyllium itself:" x={1510} y={400} hiza="orta" genislik={700} boyut={30} />
      <PopHap t={t} bas={K(1, "heart attacks")} metin="HEART ATTACKS ?" renk={RENK.mercan} x={1510} y={500} />
      <PopHap t={t} bas={K(1, "strokes")} metin="STROKES ?" renk={RENK.mercan} x={1510} y={590} />
      <PopHap t={t} bas={K(2, "encouraging")} metin="LOWER LDL: ENCOURAGING" renk={RENK.yesil} x={1510} y={730} />
      <PopHap t={t} bas={K(2, "separate question")} metin="A SEPARATE QUESTION" renk={RENK.lacivert} x={1510} y={830} />
    </>
  );
};

export default S36;
