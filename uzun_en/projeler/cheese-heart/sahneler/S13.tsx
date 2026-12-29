import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Ikon, IkonYol, Kamera, KaynakEtiketi, Liste, Not, Ortu, Panel, RENK, SP, VurguRozet, BolumKarti, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 13: iki cam kap seviye benzetmesi; solda LDL sayıları, sağda HDL.
const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tHdl = c[1].bas;
  const [sc, al] = pop(t, K(1, "dipped"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [70, 45, 1780])}>
        <Etiket t={t} bas={K(0, "lower") - 0.1} capa={[660, 330]} konum={[1060, 150]} metin="WITH BUTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "With cheese")} capa={[1200, 760]} konum={[1250, 390]} metin="WITH CHEESE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "LDL")} metin="LDL" x={310} y={300} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "six and a half")} vurgu="≈ –6.5%" not="with cheese" x={310} y={370} genislik={450} />
      <Not t={t} bas={K(0, "eight or nine")} metin="≈ 8–9 mg/dL" x={310} y={600} hiza="orta" genislik={450} boyut={46} agirlik={800} />
      <Baslik t={t} bas={tHdl} metin="HDL" x={1665} y={300} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "good cholesterol")} metin={"the “good” cholesterol"} x={1665} y={370} hiza="orta" genislik={480} boyut={32} />
      <div style={{ position: "absolute", left: 1665, top: 520, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "10px 30px", whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 56, color: RENK.mercan }}>↓ A LITTLE</div>
      <div style={{ position: "absolute", left: 56, top: 900, opacity: eout(ilerle(t, 0.3, 0.5)), fontFamily: INTER, fontWeight: 800,
        fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE LEVELS</div>
    </>
  );
};

export default S13;
