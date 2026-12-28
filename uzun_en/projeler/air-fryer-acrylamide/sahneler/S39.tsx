// Sahne 39 — sepeti salla, benzer boyda kes.
import React from "react";
import { BaslikBlok, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, kis, pop } from "../kutuphane";

const CUBUK = "#EACB86";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const salla = eout(ilerle(t, K(0, "Shake"), 0.3)) * (1 - ilerle(t, K(1, "Cut") - 0.5, 0.4));
  const faz = Math.sin(t * 12) * 9;
  const [sc, al] = pop(t, K(0, "color evenly"), 0.5);
  const aKart = eout(ilerle(t, K(1, "Cut"), 0.5));
  const satirlar = [
    { bas: K(1, "thin"), boy: 14, renk: "#4A2A14", metin: "THIN: CAN BURN" },
    { bas: K(1, "thick"), boy: 46, renk: "#F3E3B4", metin: "THICK: STILL PALE" },
  ];
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        {/* sallama yayları */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={kis(salla)}>
          {[0, 1].map((i) => (
            <g key={i} fill="none" stroke={RENK.altin} strokeWidth={9} strokeLinecap="round">
              <path d={`M ${475 - i * 28 + faz} ${440 - i * 20} Q ${435 - i * 32 + faz} 540 ${475 - i * 28 + faz} ${640 + i * 20}`} />
              <path d={`M ${1500 + i * 45 + faz} ${420 - i * 30} Q ${1555 + i * 60 + faz} 540 ${1500 + i * 45 + faz} ${660 + i * 30}`} />
            </g>
          ))}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Shake")} satirlar={["SHAKE", "PARTWAY"]} x={70} y={230} boyut={100} />
      <div style={{ position: "absolute", left: 70, top: 420, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="EVEN COLOR" renk={RENK.yesil} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1400, top: 455, width: 480, padding: "26px 0 8px", opacity: aKart, background: "#FCF8EC",
        border: `4px solid ${RENK.lacivert}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER,
        fontWeight: 800, textAlign: "center", color: RENK.lacivert }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 260 * eout(ilerle(t, K(1, "similar") + i * 0.15, 0.5)), height: 26, background: CUBUK,
              border: `3px solid ${RENK.murekkep}`, borderRadius: 6, opacity: t > K(1, "similar") + i * 0.15 ? 1 : 0 }} />
          ))}
        </div>
        <div style={{ fontSize: 32, margin: "12px 0 18px", opacity: eout(ilerle(t, K(1, "similar"), 0.4)) }}>SIMILAR SIZE</div>
        {satirlar.map((r) => (
          <div key={r.metin} style={{ display: "flex", alignItems: "center", gap: 22, padding: "0 34px", height: 78,
            borderTop: "2px solid rgba(27,42,65,0.15)", opacity: eout(ilerle(t, r.bas, 0.4)) }}>
            <div style={{ width: 90, height: r.boy, background: r.renk, border: `3px solid ${RENK.murekkep}`, borderRadius: 6, flex: "none" }} />
            <span style={{ fontSize: 28, whiteSpace: "nowrap" }}>{r.metin}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default S39;
