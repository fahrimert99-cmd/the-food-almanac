// Sahne 33 — 1994 çalışması: bakımevi odası, sayılar ve dört grup. Alttaki sahte imza yamayla örtülür.
import React from "react";
import { Baslik, GorselKart, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu,
  kelimeZamani, pop, sol, INTER } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t100 = K(1, "100"), t87 = K(1, "87"), t10 = K(1, "ten weeks"), tGr = K(1, "strength exercise");
  const pG = eout(ilerle(t, t10 - 0.3, 0.6));
  const gruplar = [
    { bas: tGr, ad: "STRENGTH EXERCISE", x: 620, y: 520, renk: RENK.koyuYesil },
    { bas: K(1, "nutrition drink"), ad: "NUTRITION DRINK", x: 1300, y: 520, renk: RENK.altin },
    { bas: K(1, "both"), ad: "BOTH", x: 620, y: 730, renk: RENK.lacivert },
    { bas: K(1, "neither"), ad: "NEITHER", x: 1300, y: 730, renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 20, 1800])}>
        {/* sahte imza */}
        <div style={{ position: "absolute", left: 780, top: 975, width: 390, height: 130,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 68%, ${kagit(0)} 100%)` }} />
      </Kamera>
      <Baslik t={t} bas={K(0, "classic study")} bitis={t100 - 0.3} metin="ONE CLASSIC STUDY" x={960} y={180} boyut={84} renk={RENK.lacivert} hiza="orta"
        style={{ textShadow: `0 0 18px ${RENK.kagit}, 0 0 8px ${RENK.kagit}` }} />
      <div style={{ opacity: sol(t, t10 - 0.3) }}>
        <VurguRozet t={t} bas={t100} vurgu="100" not="frail nursing home residents" x={520} y={150} genislik={480} />
        <VurguRozet t={t} bas={t87} vurgu="87" not="average age" x={1400} y={150} genislik={360} renk={RENK.koyuYesil} />
      </div>
      <div style={{ position: "absolute", inset: 0, background: RENK.kagit, opacity: 0.93 * pG }} />
      <Baslik t={t} bas={t10} metin="TEN WEEKS, FOUR GROUPS" x={960} y={260} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      {gruplar.map((g) => {
        const [sc, al] = pop(t, g.bas, 0.5);
        return (
          <div key={g.ad} style={{ position: "absolute", left: g.x, top: g.y, width: 600, height: 160, transform: `translate(-50%, -50%) scale(${sc})`,
            opacity: al, display: "flex", alignItems: "center", justifyContent: "center", background: "#FCF8EC", border: `5px solid ${g.renk}`,
            borderRadius: 28, fontFamily: INTER, fontWeight: 800, fontSize: 40, letterSpacing: 2, color: RENK.lacivert,
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>{g.ad}</div>
        );
      })}
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "classic")} />
    </>
  );
};

export default S33;
