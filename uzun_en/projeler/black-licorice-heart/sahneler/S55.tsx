// Sahne 55 — adım 4: uyarı işaretlerini bil.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Ikon, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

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

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik?.satirlar ?? ["KNOW THE", "SIGNS"];
  const [sc, al] = pop(t, K(2, "stop"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [0, 20, 1800])}>
        {/* kadranın ortasındaki sahte yazılar boş bir göbek plakasıyla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={583} cy={443} rx={66} ry={60} transform="rotate(25 583 443)" fill="#F3EEE2" stroke="#4A4038" strokeWidth={2.5} />
          <ellipse cx={583} cy={443} rx={42} ry={38} transform="rotate(25 583 443)" fill="none" stroke="#8A7E70" strokeWidth={1.5} />
        </svg>
        <Etiket t={t} bas={K(2, "licorice")} capa={[840, 490]} konum={[900, 270]} metin="LICORICE" renk={RENK.mercan} />
      </Kamera>
      <Adim t={t} no={4} x={56} y={56} />
      <BaslikBlok t={t} bas={K(1, "Watch")} satirlar={b} x={1250} y={180} boyut={92} />
      <Liste t={t} x={1250} y={385} boyut={34} aralik={82} genislik={700} isaret="nokta" ogeler={[
        { bas: K(1, "irregular heartbeat"), metin: "IRREGULAR HEARTBEAT", renk: RENK.mercan },
        { bas: K(1, "muscle weakness"), metin: "MUSCLE WEAKNESS", renk: RENK.mercan },
        { bas: K(1, "new swelling"), metin: "NEW SWELLING", renk: RENK.mercan },
        { bas: K(1, "unusual tiredness"), metin: "UNUSUAL TIREDNESS", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 1250, top: 750, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 24, padding: "16px 36px", fontFamily: ANTON, fontSize: 54, whiteSpace: "nowrap",
        boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>STOP · CALL A DOCTOR</div>
    </>
  );
};

export default S55;
