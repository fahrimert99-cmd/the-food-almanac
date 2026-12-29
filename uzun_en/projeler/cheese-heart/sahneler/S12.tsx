import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Ikon, IkonYol, Kamera, KaynakEtiketi, Liste, Not, Ortu, Panel, RENK, SP, VurguRozet, BolumKarti, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 12: beş deneme sayacı, sonra kura ile iki kola ayrılma.
const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.2;
  const t5 = K(0, "five randomized");
  const aI = sol(t, cikis);
  const tSans = K(1, "chance decides"), tKim = K(1, "who eats what");
  const a2 = eout(ilerle(t, tSans, 0.5));
  const kol = eout(ilerle(t, tKim, 0.7));
  const hap = (x: number, y: number, metin: string, renk: string, bas: number, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis),
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "12px 32px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 1.5, color: RENK.lacivert }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [30, 40, 1810])}>
        {/* kâğıt destesindeki sahte yazı yaması */}
        <div style={{ position: "absolute", left: 232, top: 722, width: 92, height: 58, borderRadius: "50%",
          background: "radial-gradient(closest-side, #F5F5F0 0%, #F5F5F0 75%, rgba(245,245,240,0) 100%)" }} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={t5} bitis={cikis} metin="5 TRIALS" x={1450} y={270} boyut={150} hiza="orta" renk={RENK.lacivert} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Ikon key={i} t={t} bas={t5 + 0.25 + i * 0.2} bitis={cikis} ad="onay" x={1220 + i * 115} y={430} boyut={86} />
      ))}
      <Not t={t} bas={K(0, "pooled")} bitis={cikis} metin="pooled together" x={1450} y={495} hiza="orta" genislik={500} boyut={32} renk={RENK.gri} />
      {hap(1450, 620, "HARD CHEESE", RENK.altin, K(0, "hard cheese"), cikis)}
      {hap(1450, 720, "VS BUTTER", RENK.mercan, K(0, "butter"), cikis)}
      <Not t={t} bas={K(0, "similar balance")} bitis={cikis} metin="similar balance of fats" x={1450} y={800} hiza="orta" genislik={600} boyut={36} renk={RENK.koyuYesil} agirlik={800} />
      <div style={{ opacity: 1 - aI }}>
        <Baslik t={t} bas={K(1, "randomized trial")} metin="RANDOMIZED" x={1450} y={240} boyut={110} hiza="orta" renk={RENK.lacivert} />
      </div>
      {hap(1450, 400, "CHANCE DECIDES", RENK.lacivert, tSans)}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={a2}>
        {[1260, 1640].map((x) => (
          <path key={x} d={`M 1450 445 C 1450 540, ${x} 500, ${x} 600`} fill="none" stroke={RENK.lacivert} strokeWidth={6}
            strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kol} />
        ))}
      </svg>
      {hap(1260, 650, "CHEESE", RENK.altin, tKim + 0.4)}
      {hap(1640, 650, "BUTTER", RENK.mercan, tKim + 0.6)}
      <Baslik t={t} bas={K(1, "much fairer")} metin="A FAIRER TEST" x={1450} y={820} boyut={86} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S12;
