// Sahne 18 — 2018 birleşik analizi: 30 çalışma; sağdaki boş kâğıtta sayılar.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sayac, sol, ANTON, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[1].bas - 0.2;
  const t30 = K(0, "30 studies");
  const satirlar = [
    { bas: K(0, "260,000"), sayi: 260000, ust: "MORE THAN", alt: "PARTICIPANTS", renk: RENK.koyuYesil, y: 420 },
    { bas: K(0, "24,000"), sayi: 24000, ust: "ABOUT", alt: "PROSTATE CANCER CASES", renk: RENK.mercan, y: 660 },
  ];
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1860])}>
        <Etiket t={t} bas={K(1, "Combining")} capa={[420, 840]} konum={[300, 530]} metin="ONE STUDY" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "reveal patterns")} capa={[870, 690]} konum={[950, 450]} metin="MANY TOGETHER" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={t30} metin="30 STUDIES" x={1575} y={230} boyut={128} hiza="orta" renk={RENK.lacivert} />
      {satirlar.map((r) => {
        const [sc, al] = pop(t, r.bas, 0.5);
        return (
          <div key={r.alt} style={{ position: "absolute", left: 1575, top: r.y - 60, transform: `translate(-50%,0) scale(${sc})`, opacity: al * sol(t, bitis),
            textAlign: "center", whiteSpace: "nowrap" }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: RENK.altin }}>{r.ust}</div>
            <div style={{ fontFamily: ANTON, fontSize: 116, lineHeight: 1.15, color: r.renk }}>{Number(sayac(t, r.bas, r.sayi, 1.0)).toLocaleString("en-US")}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.lacivert }}>{r.alt}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1575, top: 420, transform: "translateX(-50%)", width: 520, textAlign: "center",
        opacity: eout(ilerle(t, K(1, "single study"), 0.5)), fontFamily: INTER, fontWeight: 800, fontSize: 42, lineHeight: 1.35, color: RENK.lacivert }}>
        Patterns a single study might miss
      </div>
    </>
  );
};

export default S18;
