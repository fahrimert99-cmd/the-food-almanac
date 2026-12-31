// Sahne 29 — aylar: 8 denemelik analizde net değişim yok.
import React from "react";
import { BaslikBlok, Baslik, INTER, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; metin: string; x: number }> = ({ t, bas, metin, x }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 190, transform: `scale(${sc})`, opacity: al, background: RENK.lacivert,
      color: "#fff", borderRadius: 999, padding: "12px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2,
      whiteSpace: "nowrap" }}>{metin}</div>
  );
};

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [60, 30, 1820], [20, 12, 1880])} />
      <Baslik t={t} bas={K(0, "Months")} bitis={K(1, "2024")} metin="MONTHS" x={1420} y={460} boyut={150} hiza="orta" renk={RENK.koyuYesil} />
      <Kutu t={t} bas={K(1, "eight trials")} metin="8 TRIALS" x={1080} />
      <Kutu t={t} bas={K(1, "362")} metin="362 PEOPLE" x={1350} />
      <BaslikBlok t={t} bas={K(1, "no clear")} satirlar={b.satirlar} x={1080} y={350} boyut={104} />
      <Liste t={t} x={1085} y={560} aralik={90} boyut={38} isaret="nokta" genislik={760} ogeler={[
        { bas: K(1, "fasting blood"), metin: "Fasting blood sugar", renk: RENK.altin },
        { bas: K(1, "insulin"), metin: "Insulin", renk: RENK.altin },
        { bas: K(1, "A1C"), metin: "A1C", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(1, "three-month")} metin="A1C = your three-month average" x={1085} y={850} boyut={30} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S29;
