// Sahne 20 — yeşil ışık değil: tek deney, sabit koşullar; sizin mutfağınız farklı.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Liste, Not, RENK, SP, eout, ilerle, kagit, kelimeZamani, pop, sol } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const z = ilerle(t, 0, s.sure + 0.7);
  const tIsik = K(0, "green light");
  const [sc, al] = pop(t, tIsik, 0.55);
  const gecis = c[1].bas - 0.15;
  const aB = eout(ilerle(t, K(1, "one experiment"), 0.5));
  return (
    <AbsoluteFill style={{ backgroundColor: "#F7F6F0" }}>
      {/* görsel sağa kaydırılır, solda yazı sütunu açılır */}
      <Kamera gorsel="tam/20" sinirla={false} pencere={[-330 + 20 * z, 10 * z, 1920 - 30 * z]}>
        {/* kadran altındaki anlamsız yazı örtülür */}
        <div style={{ position: "absolute", left: 632, top: 282, width: 96, height: 24, borderRadius: "50%",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #F1ECDD 0%, #F1ECDD 65%, rgba(241,236,221,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "your package")} capa={[900, 800]} konum={[1380, 900]} metin="YOUR PACKAGE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "your timing")} capa={[640, 170]} konum={[980, 120]} metin="YOUR TIMING" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 640,
        background: `linear-gradient(to right, ${kagit(0.96)} 0%, ${kagit(0.9)} 80%, ${kagit(0)} 100%)` }} />
      <div style={{ opacity: sol(t, gecis) }}>
        {al > 0 && (
          <svg width={200} height={400} style={{ position: "absolute", left: 180, top: 150, opacity: al, transform: `scale(${sc})` }}>
            <rect x={30} y={10} width={140} height={370} rx={62} fill={RENK.lacivert} />
            <circle cx={100} cy={82} r={45} fill="#6B4A4A" />
            <circle cx={100} cy={195} r={45} fill="#6E6244" />
            <circle cx={100} cy={308} r={45} fill="#6BAF55" />
            <path d="M 55 263 L 145 353 M 145 263 L 55 353" stroke={RENK.mercan} strokeWidth={18} strokeLinecap="round" />
          </svg>
        )}
        <Baslik t={t} bas={K(0, "that as")} metin="NOT A" x={280} y={640} boyut={100} hiza="orta" renk={RENK.lacivert} />
        <Baslik t={t} bas={tIsik} metin="GREEN LIGHT" x={280} y={755} boyut={100} hiza="orta" renk={RENK.mercan} />
      </div>
      {aB > 0 && (
        <div style={{ position: "absolute", left: 60, top: 150, height: 6, width: 200 * aB, background: RENK.altin }} />
      )}
      <Baslik t={t} bas={K(1, "one experiment")} metin="ONE EXPERIMENT" x={56} y={225} boyut={72} renk={RENK.koyuYesil} />
      <Liste t={t} x={60} y={310} aralik={86} boyut={34} isaret="nokta" genislik={520} ogeler={[
        { bas: K(1, "set temperatures"), metin: "Set temperatures", renk: RENK.lacivert },
        { bas: K(1, "set portion sizes"), metin: "Set portion sizes", renk: RENK.lacivert },
      ]} />
      <Not t={t} bas={K(1, "your kitchen")} metin="AT YOUR HOME" x={60} y={545} boyut={28} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={60} y={600} aralik={82} boyut={34} isaret="nokta" genislik={520} ogeler={[
        { bas: K(1, "your kitchen"), metin: "Your kitchen", renk: RENK.mercan },
        { bas: K(1, "your package"), metin: "Your package", renk: RENK.mercan },
        { bas: K(1, "your timing"), metin: "Your timing", renk: RENK.mercan },
      ]} />
      <Baslik t={t} bas={K(1, "will differ")} metin="WILL DIFFER" x={56} y={890} boyut={72} renk={RENK.mercan} />
    </AbsoluteFill>
  );
};

export default S20;
