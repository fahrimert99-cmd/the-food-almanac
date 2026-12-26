// Sahne 33 — acil belirtiler: üstte belirti hapları, telefonda "doktoru ara".
import React from "react";
import { Etiket, INTER, Kamera, RENK, SP, ilerle, kelimeZamani, pop } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = ilerle(t, 0, s.sure);
  const haplar = [
    { bas: K(0, "hot"), metin: "HOT" },
    { bas: K(0, "red"), metin: "RED" },
    { bas: K(0, "swollen"), metin: "SWOLLEN" },
    { bas: K(0, "fever"), metin: "+ FEVER" },
  ];
  const [sc, al] = pop(t, K(1, "Other conditions"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={[30 * z, -70 + 20 * z, 1920 - 60 * z]} sinirla={false}>
        <Etiket t={t} bas={K(0, "call your doctor")} capa={[640, 380]} konum={[260, 300]} metin="CALL YOUR DOCTOR" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 0, right: 0, top: 100, display: "flex", justifyContent: "center", gap: 24 }}>
        {haplar.map((h) => {
          const [a, b] = pop(t, h.bas, 0.45);
          return (
            <div key={h.metin} style={{ transform: `scale(${a})`, opacity: b, background: RENK.mercan, color: "#fff", borderRadius: 999,
              padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 38, letterSpacing: 2, whiteSpace: "nowrap",
              boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>{h.metin}</div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 1650, top: 330, width: 450, marginLeft: -225, textAlign: "center", opacity: al,
        transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${RENK.lacivert}`, borderRadius: 26,
        padding: "16px 14px", boxSizing: "border-box", fontFamily: INTER, fontWeight: 800, fontSize: 32, lineHeight: 1.3, color: RENK.lacivert }}>
        INFECTION CAN<br />LOOK SIMILAR
      </div>
    </>
  );
};

export default S33;
