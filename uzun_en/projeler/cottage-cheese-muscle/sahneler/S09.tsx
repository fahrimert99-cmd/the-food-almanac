// Sahne 9 — kalsiyum ve kalori: kase ortada, rozetler iki yanda.
import React from "react";
import { Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "a lot of protein"), 0.5);
  const [sc2, al2] = pop(t, K(2, "modest number"), 0.5);
  const hap = (metin: string, renk: string, olcek: number, a: number) => (
    <div style={{ transform: `scale(${olcek})`, opacity: a, background: renk, color: "#fff", borderRadius: 999, padding: "14px 32px",
      fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 1.5, whiteSpace: "nowrap" }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(1, "whole bowl")} capa={[640, 510]} konum={[300, 760]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "200")} vurgu="200+ mg" not="calcium per cup" x={270} y={320} renk={RENK.koyuYesil} genislik={400} boyut={90} />
      <VurguRozet t={t} bas={K(1, "190")} vurgu="≈ 190" not="calories, whole bowl" x={1700} y={300} renk={RENK.altin} genislik={360} boyut={100} />
      <div style={{ position: "absolute", left: 0, right: 220, top: 100, display: "flex", justifyContent: "center", gap: 22 }}>
        {hap("LOTS OF PROTEIN", RENK.koyuYesil, sc, al)}
        {hap("MODEST CALORIES", RENK.lacivert, sc2, al2)}
      </div>
    </>
  );
};

export default S09;
