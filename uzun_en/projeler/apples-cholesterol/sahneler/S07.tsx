// Sahne 7 — çözünür lif: su çeker, yumuşak jele dönüşür; örnek pektin.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const DAMLA = [[-250, -130], [-150, 150], [30, -170], [170, 140], [260, -90], [-270, 70], [110, -150], [-40, 160]];
const HEDEF = [[-150, -20], [-90, 45], [-10, -50], [70, 48], [150, -18], [-55, 0], [50, -12], [105, 10]];

const Haplik: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER,
      fontWeight: 800, fontSize: 32, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tLif = K(0, "soluble fiber"), tSu = K(1, "attracts water"), tJel = K(1, "soft gel"), tYol = K(1, "moves through");
  const aLif = eout(ilerle(t, tLif + 0.3, 0.6));
  const pSu = einout(ilerle(t, tSu, 1.3));
  const pJel = eout(ilerle(t, tJel, 0.8));
  const pYol = einout(ilerle(t, tYol, 1.8));
  const cx = 1360 + 90 * pYol, cy = 520;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 50, 1820])}>
        <Etiket t={t} bas={K(2, "Pectin")} capa={[820, 620]} konum={[1110, 830]} metin="PECTIN" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={tLif} metin={b.satirlar.join(" ")} x={1420} y={210} boyut={116} hiza="orta" renk={RENK.koyuYesil} />
      {/* şematik: lif ipliği, su damlaları, jel */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {/* sindirim yolu */}
        <g opacity={eout(ilerle(t, tYol, 0.5))}>
          <line x1={1060} y1={660} x2={1770} y2={660} stroke={RENK.altin} strokeWidth={6} strokeDasharray="18 14"
            strokeDashoffset={-60 * pYol} />
          <polygon points="1800,660 1762,640 1762,680" fill={RENK.altin} />
        </g>
        <ellipse cx={cx} cy={cy} rx={225 * pJel} ry={108 * pJel} fill="#E5B44A" fillOpacity={0.34} stroke={RENK.altin} strokeWidth={5} opacity={pJel} />
        <path d={`M ${cx - 180} ${cy} q 45 -70 90 0 t 90 0 t 90 0 t 90 0`} fill="none" stroke={RENK.yesil} strokeWidth={14}
          strokeLinecap="round" opacity={aLif} />
        {DAMLA.map(([dx, dy], i) => {
          const x = cx + dx + (HEDEF[i][0] - dx) * pSu, y = cy + dy + (HEDEF[i][1] - dy) * pSu;
          return (
            <path key={i} transform={`translate(${x} ${y})`} d="M 0 -22 C 9 -8 15 0 15 8 A 15 15 0 1 1 -15 8 C -15 0 -9 -8 0 -22 Z"
              fill="#5B8FC2" stroke="#fff" strokeWidth={3} opacity={eout(ilerle(t, tSu - 0.2 + i * 0.05, 0.4))} />
          );
        })}
      </svg>
      <Haplik t={t} bas={tSu} metin="ATTRACTS WATER" x={1400} y={335} renk="#5B8FC2" />
      <Haplik t={t} bas={tJel} metin="SOFT GEL" x={1400} y={740} renk={RENK.altin} />
      <Haplik t={t} bas={K(2, "jam set")} metin="HELPS JAM SET" x={1480} y={830} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1720, top: 885, opacity: aLif, fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 2,
        color: RENK.altin, border: `3px solid ${RENK.altin}`, background: "#FCF6E6", borderRadius: 999, padding: "4px 14px",
        transform: "translateX(-50%)" }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S07;
