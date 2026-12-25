// Sahne 10 — laboratuvar: bazı küçük parçalar (peptit) kanda birbirine bağlı görülür.
import React from "react";
import { Etiket, Hap, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const P = ({ t, bas, bitis = 1e9, x, y, metin }: { t: number; bas: number; bitis?: number; x: number; y: number; metin: string }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  ) : null;
};

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPep = K(1, "peptides"), tBag = K(1, "partly joined");
  const aZ = eout(ilerle(t, K(1, "small collagen fragments"), 0.5));
  const bag = eout(ilerle(t, tBag, 0.7));
  const [sc, al] = pop(t, tBag, 0.5);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [90, 50, 1760])}>
        <Etiket t={t} bas={K(1, "collagen")} capa={[1490, 620]} konum={[1650, 430]} metin="COLLAGEN" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "bloodstream")} capa={[560, 540]} konum={[330, 330]} metin="IN THE BLOODSTREAM" renk={RENK.koyuYesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} bas={K(1, "Japanese")} />
      <P t={t} bas={K(0, "whole story") - 0.3} bitis={K(1, "Japanese")} x={960} y={160} metin="NOT THE WHOLE STORY" />
      {/* boncuk zinciri: parçalar bir araya gelip bağlı kalır */}
      {aZ > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aZ }}>
          <rect x={490} y={105} width={600} height={180} rx={28} fill="#FCF8EC" stroke={RENK.altin} strokeWidth={4} />
          {[0, 1, 2].map((g) => {
            const x0 = 560 + g * 170 + (1 - bag) * (g - 1) * 14;
            return (
              <g key={g}>
                <line x1={x0} y1={170} x2={x0 + 90} y2={170} stroke={RENK.lacivert} strokeWidth={7} opacity={bag} />
                {[0, 1, 2].map((i) => (
                  <circle key={i} cx={x0 + i * 45} cy={170 + Math.sin(t * 2 + g * 3 + i) * 6 * (1 - bag)} r={18} fill={RENK.altin}
                    stroke={RENK.lacivert} strokeWidth={3} />
                ))}
              </g>
            );
          })}
          <text x={790} y={253} textAnchor="middle" opacity={eout(ilerle(t, tPep, 0.4))}
            style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3, fill: RENK.lacivert }}>PEPTIDES</text>
        </svg>
      )}
      <div style={{ position: "absolute", left: 790, top: 300, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.koyuYesil, color: "#fff", borderRadius: 999, padding: "8px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28 }}>
        STILL PARTLY JOINED
      </div>
    </>
  );
};

export default S10;
