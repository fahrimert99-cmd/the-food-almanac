import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 46 — ipucu 2: haftada 2 cup (FDA ifadesi) = yaklaşık ⅔ cup'lık 3 porsiyon.
const Ipucu: React.FC<{ t: number; bas: number; no: number }> = ({ t, bas, no }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 56, top: 44, transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center",
      gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "8px 8px 8px 28px", color: "#fff", fontFamily: INTER,
      fontWeight: 800, fontSize: 28, letterSpacing: 3 }}>
      TIP
      <span style={{ width: 52, height: 52, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 32, letterSpacing: 0 }}>{no}</span>
    </div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPor = K(2, "three servings"), tDev = K(3, "don't suggest");
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 20, 1800])}>
        <Etiket t={t} bas={K(1, "2 cups")} capa={[600, 560]} konum={[240, 420]} metin="1 CUP" renk={RENK.koyuYesil} boyut={34} bitis={tPor - 0.1} />
        <Etiket t={t} bas={K(1, "2 cups") + 0.25} capa={[1330, 560]} konum={[1680, 420]} metin="1 CUP" renk={RENK.koyuYesil} boyut={34} bitis={tPor - 0.1} />
      </Kamera>
      <Ipucu t={t} bas={0.05} no={2} />
      <Baslik t={t} bas={K(1, "2 cups")} bitis={tPor - 0.25} metin="2 CUPS A WEEK" x={960} y={170} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} bas={K(1, "FDA wording")} bitis={tPor - 0.1} metin="FDA wording" y={136} />
      {[0, 1, 2].map((i) => {
        const [sc, al] = pop(t, tPor + i * 0.22, 0.45);
        const a = al * sol(t, tDev - 0.15);
        return (
          <div key={i} style={{ position: "absolute", left: 960 + (i - 1) * 270, top: 70, transform: `translate(-50%, 0) scale(${sc})`, opacity: a,
            width: 230, padding: "12px 0", textAlign: "center", background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 24,
            boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 70, lineHeight: 1.1, color: RENK.koyuYesil }}>⅔ CUP</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>serving {i + 1}</div>
          </div>
        );
      })}
      <Baslik t={t} bas={tDev} metin="NO HUGE AMOUNTS" x={960} y={170} boyut={100} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S46;
