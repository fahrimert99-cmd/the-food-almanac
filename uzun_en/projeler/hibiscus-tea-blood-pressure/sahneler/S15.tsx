// Sahne 15 — iki aynı demlik: 30 plasebo, 35 hibiskus; kimse bilmiyor.
import React from "react";
import { ANTON, BaslikBlok, INTER, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (x: number, sayi: string, ad: string, renk: string, bas: number) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x, top: 105, width: 340, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        textAlign: "center", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "2px 0 12px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 96, color: renk, lineHeight: 1.2 }}>{sayi}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{ad}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 24, 1850])}>
        <Ikon t={t} bas={K(1, "told")} ad="soru" x={355} y={590} boyut={130} zemin={RENK.lacivert} />
        <Ikon t={t} bas={K(1, "who got what")} ad="soru" x={750} y={590} boyut={130} zemin={RENK.lacivert} />
      </Kamera>
      {kart(375, "30", "PLACEBO DRINK", RENK.gri, K(0, "30"))}
      {kart(765, "35", "HIBISCUS TEA", RENK.mercan, K(0, "35"))}
      <BaslikBlok t={t} bas={0.3} satirlar={["DOUBLE", "BLIND"]} x={1340} y={320} boyut={144} />
      <Not t={t} bas={K(0, "artificial")} metin="Placebo: artificial hibiscus flavor and color" x={1346} y={600} boyut={36} genislik={500} />
      <Not t={t} bas={K(1, "Neither side")} metin="NEITHER SIDE KNEW" x={1346} y={770} boyut={42} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S15;
