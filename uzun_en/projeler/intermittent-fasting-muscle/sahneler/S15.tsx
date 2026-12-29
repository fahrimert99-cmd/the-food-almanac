// Sahne 15 — HALLO P pilot çalışması.
import React from "react";
import { Baslik, Kamera, Liste, RENK, SP, VurguRozet, INTER, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.15;
  const aK = eout(ilerle(t, K(0, "called"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      <Baslik t={t} bas={K(0, "pilot")} metin="PILOT STUDY" x={1440} y={140} boyut={34} renk={RENK.altin} hiza="orta" font="inter" aralik={8} />
      <Baslik t={t} bas={K(0, "HALLO P")} metin="HALLO P" x={1440} y={245} boyut={128} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "90")} bitis={son} vurgu="90" not="adults aged 60 and older" x={1440} y={370} genislik={480} boyut={130} />
      <Baslik t={t} bas={K(0, "nine months")} bitis={son} metin="NINE MONTHS" x={1440} y={700} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Liste t={t} x={1170} y={390} boyut={38} aralik={110} isaret="nokta" genislik={700} ogeler={[
        { bas: K(1, "67"), metin: "Average age about 67" },
        { bas: K(1, "overweight"), metin: "Overweight or obesity", renk: RENK.altin },
        { bas: K(1, "most were"), metin: "Most were women", renk: RENK.lacivert },
      ]} />
      {s.meta.etiket && (
        <div style={{ position: "absolute", left: 1440, top: 850, transform: "translateX(-50%)", opacity: aK, whiteSpace: "nowrap",
          background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 28px", fontFamily: INTER, fontWeight: 800,
          fontSize: 26 }}>{s.meta.etiket}</div>
      )}
    </>
  );
};

export default S15;
