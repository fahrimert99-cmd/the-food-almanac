// Sahne 38 — chia şişer: 27 kat su; boğazda ya da yemek borusunda takılabilir.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t27 = K(0, "27 times"), tIf = K(1, "If that") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket t={t} bas={K(1, "swelling")} capa={[640, 500]} konum={[960, 520]} renk={RENK.lacivert} metin="SWOLLEN GEL" />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1360} y={180} boyut={104} hiza="orta" bitis={tIf} />
      <VurguRozet t={t} bas={t27} vurgu={`UP TO ${b.vurgu}`} not={b.not} x={1360} y={400} boyut={96} genislik={520} bitis={tIf} />
      {/* 27 damla: her biri chia'nın kendi ağırlığı kadar su */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, tIf) }}>
        {Array.from({ length: 27 }, (_, i) => {
          const [sc, al] = pop(t, t27 + 0.2 + i * 0.05, 0.35);
          const x = 1104 + (i % 9) * 64, y = 670 + Math.floor(i / 9) * 82;
          return al > 0 ? (
            <path key={i} transform={`translate(${x} ${y}) scale(${sc})`} opacity={al} fill="#5B8DB8" stroke={RENK.lacivert} strokeWidth={2.5}
              d="M0 -32 C6 -18 20 -6 20 8 A20 20 0 0 1 -20 8 C-20 -6 -6 -18 0 -32 Z" />
          ) : null;
        })}
      </svg>
      <Ikon t={t} bas={tIf + 0.3} ad="uyari" x={1360} y={220} boyut={130} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "swelling")} satirlar={["IF IT SWELLS", "INSIDE"]} x={1360} y={360} boyut={80} hiza="orta" />
      {/* boğaz YA DA yemek borusu (sıra değil) */}
      <div style={{ position: "absolute", left: 1360, top: 620, transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", gap: 18 }}>
        {[["THROAT", K(1, "throat")], ["OR", K(1, "or food")], ["FOOD PIPE", K(1, "food pipe")]].map(([m, bas]) => {
          const [sc, al] = pop(t, bas as number, 0.5);
          return (
            <div key={m} style={{ opacity: al, transform: `scale(${sc})`, whiteSpace: "nowrap", fontFamily: m === "OR" ? ANTON : INTER,
              fontWeight: m === "OR" ? 400 : 800, fontSize: 38, color: m === "OR" ? RENK.altin : RENK.murekkep,
              ...(m === "OR" ? {} : { background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 30px" }) }}>{m}</div>
          );
        })}
      </div>
      <VurguRozet t={t} bas={K(1, "get stuck")} vurgu="CAN GET STUCK" x={1360} y={720} boyut={64} genislik={560} renk={RENK.mercan} />
    </>
  );
};

export default S38;
