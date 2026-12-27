// Sahne 10 — plasebo kontrolü: kimse bilmez; ikinci testte puan yükselebilir.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik?.satirlar ?? ["PLACEBO", "CONTROLLED"];
  const tMatters = K(2, "That matters");
  const tSecond = K(2, "second time");
  const aKutu = eout(ilerle(t, tMatters, 0.5));
  const p1 = eout(ilerle(t, K(2, "people"), 0.8));
  const p2 = eout(ilerle(t, tSecond, 0.9));
  const cubuk = (x: number, h: number, p: number, renk: string, ad: string) => (
    <>
      <rect x={x} y={720 - h * p} width={150} height={h * p} rx={10} fill={renk} />
      <text x={x + 75} y={766} textAnchor="middle" opacity={p} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>{ad}</text>
    </>
  );
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1780])}>
        <Etiket t={t} bas={K(0, "placebo")} capa={[800, 470]} konum={[800, 235]} metin="PLACEBO" renk={RENK.mercan} />
        <Ikon t={t} bas={K(1, "neither the volunteers")} bitis={tMatters} ad="soru" x={320} y={285} zemin={RENK.lacivert} />
        <Ikon t={t} bas={K(1, "nor the testers")} bitis={tMatters} ad="soru" x={620} y={830} zemin={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "best trials")} bitis={tMatters - 0.2} satirlar={b} x={1500} y={360} boyut={120} hiza="orta" />
      <Not t={t} bas={K(1, "who is getting")} bitis={tMatters - 0.2} metin="Who gets the real thing stays hidden until the end" x={1500} y={600}
        hiza="orta" genislik={560} />
      {aKutu > 0 && (
        <div style={{ position: "absolute", left: 1150, top: 170, width: 700, height: 650, borderRadius: 30, background: "#FCF8EC",
          border: `4px solid ${RENK.altin}`, opacity: aKutu * sol(t, 1e9), boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }} />
      )}
      {aKutu > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={aKutu}>
          <text x={1500} y={248} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, fill: RENK.lacivert }}>SAME TEST, TAKEN TWICE</text>
          <text x={1500} y={296} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 3, fill: RENK.altin }}>ILLUSTRATIVE</text>
          <line x1={1240} x2={1760} y1={720} y2={720} stroke={RENK.murekkep} strokeWidth={4} />
          {cubuk(1295, 240, p1, RENK.gri, "1ST TIME")}
          {cubuk(1555, 340, p2, RENK.yesil, "2ND TIME")}
        </svg>
      )}
    </>
  );
};

export default S10;
