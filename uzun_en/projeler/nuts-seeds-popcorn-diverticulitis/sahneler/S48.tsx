// Sahne 48.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, ANTON, pop, Baslik, Not, Liste, KaynakEtiketi } from "../kutuphane";

// adım numarası rozeti
const Adim: React.FC<{ t: number; n: number; x: number; y: number }> = ({ t, n, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 96, height: 96, borderRadius: "50%", background: RENK.altin, color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, transform: `scale(${sc})`,
      opacity: al, border: `4px solid ${RENK.kagitAcik}`, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{n}</div>
  );
};

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [40, 40, 1840], [80, 70, 1740])}>
        <Etiket t={t} bas={K(1, "Drink")} capa={[360, 660]} konum={[290, 380]} metin="DRINK ENOUGH" renk={RENK.altin} />
      </Kamera>
      <Adim t={t} n={3} x={1210} y={140} />
      <Baslik t={t} bas={K(1, "Drink")} metin="FIBER NEEDS" x={1210} y={320} boyut={108} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "fiber")} metin="WATER" x={1210} y={450} boyut={108} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "check")  - 0.05} metin="Check with your care team first if:" x={1214} y={560} boyut={34} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1214} y={630} aralik={78} boyut={32} isaret="nokta" genislik={740} ogeler={[
        { bas: K(2, "heart failure"), metin: "Heart failure", renk: RENK.altin },
        { bas: K(2, "kidney disease"), metin: "Kidney disease + fluid limit", renk: RENK.altin },
        { bas: K(2, "special diet"), metin: "A special diet", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S48;
