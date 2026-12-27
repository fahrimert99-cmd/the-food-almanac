// Sahne 14 — daha güçlü deneme: USDA + Tufts; 37 kişi, 60–75 yaş, 90 gün.
import React from "react";
import { Baslik, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t37 = K(1, "37");
  const kurum = [
    { bas: K(0, "United States"), metin: "U.S. DEPARTMENT OF AGRICULTURE" },
    { bas: K(0, "Tufts"), metin: "TUFTS UNIVERSITY" },
  ];
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 20, 1740])} />
      <div style={{ position: "absolute", left: 340, top: 112, width: 1040, height: 130, borderRadius: 26, background: "#FCF8EC",
        border: `4px solid ${RENK.koyuYesil}`, opacity: pop(t, K(0, "stronger test"), 0.4)[1] * sol(t, t37 - 0.15) }} />
      <Baslik t={t} bas={K(0, "stronger test")} bitis={t37 - 0.15} metin="A STRONGER TEST" x={860} y={180} boyut={90} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 0, width: 1720, top: 264, display: "flex", justifyContent: "center", gap: 24, opacity: sol(t, t37 - 0.15) }}>
        {kurum.map((k) => {
          const [sc, al] = pop(t, k.bas, 0.5);
          return (
            <div key={k.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.lacivert, color: "#fff", borderRadius: 999,
              padding: "12px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28, whiteSpace: "nowrap" }}>{k.metin}</div>
          );
        })}
      </div>
      <VurguRozet t={t} bas={t37} vurgu="37" not="adults" x={480} y={110} genislik={330} />
      <VurguRozet t={t} bas={K(1, "aged 60")} vurgu="60–75" not="years old" x={860} y={110} genislik={330} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "90")} vurgu="90" not="days" x={1240} y={110} genislik={330} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S14;
