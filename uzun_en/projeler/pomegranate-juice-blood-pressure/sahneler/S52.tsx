// Sahne 52 — ölçümleri yaz: notlar defter sayfalarının üstünde.
import React from "react";
import { ANTON, Ikon, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random, sol } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const yazi = (bas: number, bitis: number, y: number, metin: string, alt: string) => {
    const a = eout(ilerle(t, bas, 0.5)) * sol(t, bitis);
    return (
      <div style={{ position: "absolute", left: 270, width: 630, top: y, opacity: a, transform: `translateY(${(1 - a) * 14}px)`,
        textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 70, color: RENK.koyuYesil, lineHeight: 1.1 }}>{metin}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>{alt}</div>
      </div>
    );
  };
  const tDesen = K(2, "single reading");
  const aDesen = eout(ilerle(t, tDesen, 0.5));
  const aCizgi = eout(ilerle(t, K(2, "pattern"), 0.7));
  const [sU, aU] = pop(t, K(3, "never"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        {yazi(K(0, "Write"), tDesen - 0.3, 290, "WRITE IT DOWN", "A couple of weeks before you start")}
        {yazi(K(0, "keep going"), tDesen - 0.3, 470, "KEEP GOING", "Afterward, too")}
        {yazi(K(1, "Bring"), tDesen - 0.3, 650, "BRING IT", "To your next visit")}
        {aDesen > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aDesen }}>
            <text x={585} y={330} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 64, fill: RENK.koyuYesil }}>LOOK AT THE PATTERN</text>
            {Array.from({ length: 12 }, (_, i) => {
              const tek = i === 4;
              const y = tek ? 440 : 610 + (random(`n${i}`) - 0.5) * 80;
              const [sc, al] = pop(t, tDesen + 0.1 + i * 0.08, 0.4);
              return <circle key={i} cx={300 + i * 52} cy={y} r={14 * sc} opacity={al} fill={tek ? RENK.mercan : RENK.lacivert} />;
            })}
            <line x1={280} x2={280 + 610 * aCizgi} y1={610} y2={610} stroke={RENK.altin} strokeWidth={7} strokeDasharray="18 12" opacity={aCizgi > 0 ? 1 : 0} />
            <text x={508} y={420} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.mercan }}>one reading</text>
            <text x={585} y={780} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, fill: RENK.altin }}>ILLUSTRATIVE</text>
          </svg>
        )}
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 885, transform: `translate(-50%, -50%) scale(${sU})`, opacity: aU,
        whiteSpace: "nowrap", background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "20px 48px 20px 110px",
        fontFamily: INTER, fontWeight: 800, fontSize: 38, boxShadow: "0 12px 30px rgba(48,40,34,0.35)" }}>
        Never stop or change a medicine on your own
      </div>
      <Ikon t={t} bas={K(3, "never")} ad="uyari" x={475} y={885} boyut={84} zemin={RENK.mercan} />
    </>
  );
};

export default S52;
