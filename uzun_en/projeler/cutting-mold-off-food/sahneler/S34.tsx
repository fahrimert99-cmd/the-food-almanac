// Sahne 34: Brie'de yabancı küf atılır; sert mavi peynirde yüzey lekesi kesilir
import React from "react";
import { ANTON, Etiket, Kamera, RENK, SP, VurguRozet, eout, ilerle, sol, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tStil = K(1, "Stilton");
  const tKes = K(1, "trimmed");
  const p = eout(ilerle(t, tKes, 1.2));
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 10, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(0, "strange mold")} capa={[760, 540]} konum={[600, 180]} metin="STRANGE MOLD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "Brie")} capa={[480, 690]} konum={[350, 900]} metin="BRIE · CAMEMBERT" renk={RENK.lacivert} />
        <Etiket t={t} bas={tStil} capa={[1400, 700]} konum={[1640, 880]} metin="STILTON" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "surface spot")} capa={[1165, 495]} konum={[1180, 200]} metin="SURFACE SPOT" renk={RENK.altin} />
        {/* lekenin çevresinde kesim payı halkası */}
        {t > tKes && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <ellipse cx={1165} cy={497} rx={105} ry={78} fill="none" stroke={RENK.mercan} strokeWidth={7} strokeDasharray="18 12" opacity={p} />
          </svg>
        )}
      </Kamera>
      {/* ilk cümlenin hükmü */}
      <div style={{ position: "absolute", left: 90, top: 250, opacity: eout(ilerle(t, K(0, "discard"), 0.4)) * sol(t, K(1, "A surface") - 0.1),
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "14px 40px", fontFamily: ANTON, fontSize: 52 }}>DISCARD IT</div>
      <VurguRozet t={t} bas={K(1, "one inch")} vurgu="1 INCH" not="trim margin" x={1700} y={170} genislik={320} boyut={84} />
    </>
  );
};

export default S34;
