// Sahne 52 — adım 1: içindekiler listesini oku.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Adım numarası rozeti
const Adim: React.FC<{ t: number; no: number; x: number; y: number }> = ({ t, no, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
      background: RENK.lacivert, borderRadius: 999, padding: "8px 28px 8px 8px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
      letterSpacing: 3, color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ width: 58, height: 58, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 36, letterSpacing: 0 }}>{no}</span>
      STEP {no} OF 5
    </div>
  );
};

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 45, 1780])}>
        <Etiket t={t} bas={K(1, "ingredient list")} bitis={K(2, "anise-flavored") - 0.3} capa={[820, 720]} konum={[330, 850]} metin="CANDY BAG" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "anise-flavored")} capa={[1320, 780]} konum={[1600, 880]} metin="ANISE" renk={RENK.yesil} />
      </Kamera>
      <Adim t={t} no={1} x={56} y={56} />
      <Baslik t={t} bas={K(1, "Read")} metin="READ THE" x={1860} y={210} boyut={84} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(1, "ingredient")} metin="INGREDIENT LIST" x={1860} y={308} boyut={84} renk={RENK.koyuYesil} hiza="sag" />
      <Not t={t} bas={K(2, "without the glycyrrhizin")} metin="Taste, without glycyrrhizin" x={1860} y={368} boyut={32} hiza="sag" />
      <Liste t={t} x={1340} y={450} boyut={32} aralik={72} genislik={540} isaret="carpi" ogeler={[
        { bas: K(2, "licorice extract"), metin: "LICORICE EXTRACT", renk: RENK.mercan },
        { bas: K(2, "root"), metin: "LICORICE ROOT", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S52;
