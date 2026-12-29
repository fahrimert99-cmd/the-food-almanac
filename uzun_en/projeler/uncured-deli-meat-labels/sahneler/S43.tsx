// Sahne 43 — saklama süreleri: görsel solda, sağda üç satır.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = (bas: number, ust: string, deger: string, y: number, renk: string) => {
    const a = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 1140, top: y, width: 700, opacity: a, transform: `translateX(${(1 - a) * 30}px)`,
        background: "#FCF8EC", borderLeft: `12px solid ${renk}`, borderRadius: 18, padding: "14px 30px 18px", boxShadow: "0 10px 26px rgba(48,40,34,0.14)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 82, lineHeight: 1.15, color: renk, whiteSpace: "nowrap" }}>{deger}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [20, 14, 1880], [60, 40, 1780])}>
        {/* alttaki saatin bozuk rakamları: temiz kadran */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={827} cy={724} r={91} fill="#F7F4EA" stroke="#3a3430" strokeWidth={2} />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={827} y1={646} x2={827} y2={662} stroke="#2a2624" strokeWidth={4} transform={`rotate(${i * 30} 827 724)`} />
          ))}
          <line x1={827} y1={724} x2={884} y2={687} stroke="#2a2624" strokeWidth={5} strokeLinecap="round" />
          <line x1={827} y1={724} x2={777} y2={745} stroke={RENK.mercan} strokeWidth={6} strokeLinecap="round" />
          <circle cx={827} cy={724} r={8} fill="#2a2624" />
        </svg>
        <Etiket t={t} bas={K(0, "clock")} capa={[985, 300]} konum={[1000, 140]} metin="WATCH THE CLOCK" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "deli meat")} capa={[380, 640]} konum={[660, 890]} metin="DELI MEAT" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(1, "Once opened")} satirlar={["USE IT IN TIME"]} x={1140} y={220} boyut={92} />
      {satir(K(1, "3 to 5"), "OPENED PACKAGE", "3–5 DAYS", 320, RENK.mercan)}
      {satir(K(1, "unopened"), "UNOPENED", "ABOUT 2 WEEKS", 510, RENK.altin)}
      {satir(K(1, "keep your refrigerator"), "REFRIGERATOR", "40°F OR COLDER", 700, RENK.koyuYesil)}
    </>
  );
};

export default S43;
