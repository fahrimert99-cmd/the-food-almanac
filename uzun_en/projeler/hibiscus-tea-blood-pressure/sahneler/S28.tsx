// Sahne 28 — çalışmalar arasında uyuşmazlık, alt sayı ve yanlılık riski.
import React from "react";
import { BaslikBlok, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; h: number; children: React.ReactNode }> = ({ t, bas, y, h, children }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1180, top: y, width: 680, height: h, transform: `scale(${sc})`, opacity: al,
      background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 26, textAlign: "center",
      boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>{children}</div>
  );
};

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [, aOrta] = pop(t, K(2, "moderate"), 0.4);
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])} />
      <BaslikBlok t={t} bas={K(0, "disagreed")} satirlar={s.meta.baslik!.satirlar} x={1520} y={170} boyut={112} hiza="orta" />
      <Kart t={t} bas={K(1, "bottom number")} y={420} h={190}>
        <div style={{ fontSize: 30, letterSpacing: 3, marginTop: 30, color: RENK.altin }}>BOTTOM NUMBER</div>
        <div style={{ fontSize: 34, marginTop: 22, opacity: pop(t, K(1, "not clearly"), 0.4)[1] }}>NOT CLEARLY BEYOND CHANCE</div>
      </Kart>
      <Kart t={t} bas={K(2, "risk of bias")} y={660} h={210}>
        <div style={{ fontSize: 30, letterSpacing: 3, marginTop: 30, color: RENK.altin }}>RISK OF BIAS</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 30 }}>
          {["LOW", "MODERATE", "HIGH"].map((m, i) => (
            <div key={m} style={{ width: 190, padding: "14px 0", borderRadius: 14, fontSize: 28, position: "relative", background: "#EAE4D6", color: "#8A8478" }}>
              {m}
              {i === 1 && <div style={{ position: "absolute", inset: 0, borderRadius: 14, background: RENK.altin, color: "#fff", padding: "14px 0", opacity: aOrta }}>{m}</div>}
            </div>
          ))}
        </div>
      </Kart>
    </>
  );
};

export default S28;
