// Sahne 40 — sirke/karbonat daha çok giderebilir; ama çekinceler var.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAma = K(1, "But many studies");
  const uyari = [
    { bas: K(1, "stronger solutions"), metin: "STRONGER THAN HOME USE" },
    { bas: K(1, "varied widely"), metin: "RESULTS VARIED WIDELY" },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "vinegar")} metin="VINEGAR" capa={[430, 400]} konum={[200, 300]} renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "baking soda")} metin="BAKING SODA" capa={[780, 600]} konum={[790, 360]} renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "may remove")} bitis={tAma - 0.2} metin="MAY REMOVE MORE" x={960} y={140} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 480, right: 0, top: 110, display: "flex", justifyContent: "center", gap: 30 }}>
        {uyari.map((u) => {
          const a = eout(ilerle(t, u.bas, 0.5)) * sol(t, 1e9);
          return (
            <div key={u.metin} style={{ opacity: a, transform: `translateY(${(1 - a) * 12}px)`, background: "#FCF8EC",
              border: `4px solid ${RENK.mercan}`, borderRadius: 999, padding: "14px 34px", whiteSpace: "nowrap",
              fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 1, color: RENK.lacivert }}>{u.metin}</div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export default S40;
