// Sahne 48 — kronik böbrek hastalığı.
import React from "react";
import { Baslik, INTER, pop, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

type Cip = { bas: number; metin: string; renk: string };
const Cipler: React.FC<{ t: number; y: number; ogeler: Cip[] }> = ({ t, y, ogeler }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y - 30, display: "flex", justifyContent: "center", gap: 28 }}>
    {ogeler.map((o) => {
      const [sc, al] = pop(t, o.bas, 0.5);
      return (
        <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${o.renk}`,
          borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 1.5, color: RENK.murekkep }}>{o.metin}</div>
      );
    })}
  </div>
);

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSor = K(1, "Ask") - 0.25;
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "chronic kidney")} metin="KIDNEY DISEASE?" x={960} y={180} boyut={92} hiza="orta" renk={RENK.lacivert} />
      {t < tSor && (
        <Cipler t={t} y={285} ogeler={[
          { bas: K(0, "limit protein"), metin: "MAY LIMIT PROTEIN", renk: RENK.mercan },
          { bas: K(0, "sodium"), metin: "AND SODIUM", renk: RENK.mercan },
        ]} />
      )}
      <Not t={t} bas={K(0, "dialysis")} bitis={tSor} metin="Dialysis changes the picture again" x={960} y={335} hiza="orta" genislik={900} boyut={34} agirlik={800} />
      <Not t={t} bas={tSor + 0.25} metin="Ask what fits you" x={960} y={250} hiza="orta" genislik={900} boyut={44} agirlik={800} renk={RENK.koyuYesil} />
      <Cipler t={t} y={350} ogeler={[
        { bas: K(1, "doctor"), metin: "YOUR DOCTOR", renk: RENK.lacivert },
        { bas: K(1, "renal dietitian"), metin: "RENAL DIETITIAN", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S48;
