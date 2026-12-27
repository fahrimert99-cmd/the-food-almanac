// Sahne 21 — sıralama: solda domuz yağı ve şişe, sağda en kötü / en iyi kartları.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sk, ak] = pop(t, K(1, "butter"), 0.55);
  const [si, ai] = pop(t, K(2, "Seed oils"), 0.55);
  const kutu = (renk: string): React.CSSProperties => ({ position: "absolute", left: 1110, width: 740, boxSizing: "border-box",
    background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 26, padding: "18px 34px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" });
  const ust: React.CSSProperties = { fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert };
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [24, 16, 1830])}>
        <Etiket t={t} bas={K(0, "Lard")} capa={[370, 800]} konum={[260, 930]} metin="LARD" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "similar")} metin={s.meta.baslik?.satirlar.join(" ") ?? "OIL VS LARD"} x={1480} y={220} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ ...kutu(RENK.mercan), top: 340, transform: `scale(${sk})`, opacity: ak }}>
        <div style={ust}>WORST FOR LDL</div>
        <div style={{ fontFamily: ANTON, fontSize: 68, lineHeight: 1.35, color: RENK.mercan }}>BUTTER · LARD</div>
      </div>
      <div style={{ ...kutu(RENK.yesil), top: 540, height: 390, transform: `scale(${si})`, opacity: ai }}>
        <div style={ust}>SEED OILS: AMONG THE BEST</div>
        {["safflower", "canola", "sunflower"].map((y) => {
          const [sc, al] = pop(t, K(2, y), 0.5);
          return (
            <div key={y} style={{ fontFamily: ANTON, fontSize: 68, lineHeight: 1.45, color: RENK.koyuYesil,
              transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>{y.toUpperCase()}</div>
          );
        })}
      </div>
    </>
  );
};

export default S21;
