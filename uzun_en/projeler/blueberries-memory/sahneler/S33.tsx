// Sahne 33 — haftada 1+ vs ayda 1'den az; üç test, yaklaşık 2 yıl arayla.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; ust: string; alt: string; renk: string; bitis: number }> = ({ t, bas, y, ust, alt, renk, bitis }) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: 1540, top: y, width: 520, transform: `translate(-50%,0) scale(${sc})`, opacity: al * sol(t, bitis),
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "10px 0 18px", textAlign: "center" }}>
      <div style={{ fontFamily: ANTON, fontSize: 82, color: renk, lineHeight: 1.15 }}>{ust}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{alt}</div>
    </div>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const git = K(1, "The women") - 0.3;
  const b3 = K(1, "three times");
  const b2 = K(1, "about two years");
  const Y = [330, 500, 670];
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [100, 56, 1720])}>
        <Etiket t={t} bas={K(0, "blueberries")} capa={[880, 780]} konum={[520, 620]} metin="BLUEBERRIES" renk={RENK.lacivert} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "at least once") - 0.3, 0.5))} genislik={780} />
      <Kart t={t} bas={K(0, "at least once")} y={200} ust="1+ A WEEK" alt="blueberries" renk={RENK.yesil} bitis={git} />
      <Kart t={t} bas={K(0, "slower decline")} y={400} ust="SLOWER" alt="decline" renk={RENK.koyuYesil} bitis={git} />
      <Kart t={t} bas={K(0, "less than once")} y={640} ust="< 1 A MONTH" alt="the comparison" renk={RENK.mercan} bitis={git} />
      {t >= git && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={1400} x2={1400} y1={Y[0]} y2={Y[0] + 340 * eout(ilerle(t, b3, 1.0))} stroke={RENK.lacivert} strokeWidth={6} />
          {Y.map((y, i) => {
            const [sc, al] = pop(t, b3 + i * 0.3, 0.45);
            return (
              <g key={i} opacity={al} transform={`translate(1400 ${y}) scale(${sc})`}>
                <circle r={38} fill={RENK.koyuYesil} stroke="#fff" strokeWidth={5} />
                <text y={14} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 40, fill: "#fff" }}>{i + 1}</text>
                <text x={66} y={11} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, fill: RENK.lacivert }}>MEMORY TEST</text>
              </g>
            );
          })}
        </svg>
      )}
      <div style={{ position: "absolute", left: 1540, top: 190, transform: "translateX(-50%)", opacity: eout(ilerle(t, b3, 0.5)),
        fontFamily: ANTON, fontSize: 72, color: RENK.lacivert, whiteSpace: "nowrap" }}>TESTED 3 TIMES</div>
      <div style={{ position: "absolute", left: 1540, top: 750, transform: "translateX(-50%)", opacity: eout(ilerle(t, b2, 0.5)),
        fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>ABOUT 2 YEARS APART</div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S33;
