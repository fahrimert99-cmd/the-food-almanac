// Sahne 12 — 2019 derlemesi: 15 çalışma, 534 kişi, LDL yaklaşık 6 puan düşük.
import React from "react";
import { ANTON, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sayac } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const sayilar = [
    { bas: K(0, "15"), hedef: 15, ad: "TRIALS", x: 1200 },
    { bas: K(0, "534"), hedef: 534, ad: "PEOPLE", x: 1630 },
  ];
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        {/* kitaplardaki sahte yazıları örter */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={262} y1={727} x2={298} y2={762} stroke="#fbfaf4" strokeWidth={24} strokeLinecap="round" />
          {/* görseldeki dikey kâğıt ek izini örter */}
          <defs>
            <linearGradient id="ekIzi12">
              <stop offset="0" stopColor="#f8f8ec" stopOpacity={0} />
              <stop offset="0.2" stopColor="#f8f8ec" />
              <stop offset="1" stopColor="#f8f8ec" stopOpacity={0} />
            </linearGradient>
          </defs>
          <rect x={972} y={0} width={220} height={1080} fill="url(#ekIzi12)" />
          <rect x={136} y={414} width={58} height={48} rx={12} fill="#d8c7a8" />
        </svg>
      </Kamera>
      <div style={{ position: "absolute", left: 1160, top: 140, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4,
        color: RENK.altin, opacity: eout(ilerle(t, K(0, "earlier review"), 0.5)) }}>EARLIER REVIEW · 2019</div>
      {sayilar.map((o) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.ad} style={{ position: "absolute", left: o.x, top: 200, width: 320, transform: `translateX(-40px) scale(${sc})`, opacity: al,
            textAlign: "center" }}>
            <div style={{ fontFamily: ANTON, fontSize: 150, lineHeight: 1.15, color: RENK.lacivert }}>{sayac(t, o.bas, o.hedef, 0.9)}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 5, color: RENK.koyuYesil }}>{o.ad}</div>
          </div>
        );
      })}
      <VurguRozet t={t} bas={K(1, "6 milligrams")} vurgu={s.meta.baslik!.vurgu!} not="mg/dL lower LDL" x={1495} y={520} boyut={200} genislik={560} />
      <Not t={t} bas={K(1, "LDL drop")} metin="the LDL drop it found" x={1495} y={850} hiza="orta" genislik={700} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S12;
