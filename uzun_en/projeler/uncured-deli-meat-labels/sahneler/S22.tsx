import React from "react";
import { Etiket, INTER, ANTON, Kamera, kameraYolu, kelimeZamani, KaynakEtiketi, RENK, SP, eout, ilerle, pop, sol, sayac, Baslik } from "../kutuphane";

const kart: React.CSSProperties = { position: "absolute", background: "#FCF8EC", borderRadius: 26,
  boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert };
// Sahne 22 — IARC 2015: Grup 1. Kitap sırtlarındaki sahte yazılar renk yamalarıyla kapalı.
const YAMA: [number, number, number, number, string][] = [
  [365, 132, 27, 68, "#e1d8b9"],
  [547, 157, 48, 69, "#595853"],
  [597, 162, 35, 68, "#6a6552"],
  [570, 252, 42, 40, "#c1b793"],
  [554, 322, 53, 55, "#63645c"],
  [607, 325, 25, 50, "#8c8374"],
  [369, 402, 41, 75, "#cc9378"],
  [576, 392, 51, 53, "#665850"],
  [561, 480, 51, 72, "#515352"],
  [612, 477, 28, 68, "#727063"],
  [569, 562, 48, 60, "#cea786"],
  [575, 645, 47, 52, "#7d776b"],
  [575, 712, 42, 60, "#948f72"],
  [600, 785, 47, 70, "#784943"],
];

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gir = (b: number, bitis = 1e9) => eout(ilerle(t, b, 0.45)) * sol(t, bitis);
  const b = s.meta.baslik!;
  const tGrup = K(0, "Group 1");
  const [sc, al] = pop(t, K(1, "causes"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {YAMA.map(([x, y, w, h, renk], i) => (
            <g key={i}>
              <rect x={x} y={y + 4} width={w} height={h - 8} rx={8} fill={renk} opacity={0.96} />
              <rect x={x + 3} y={y + 9} width={w - 6} height={h - 18} rx={5} fill="none" stroke="#c9a85a" strokeOpacity={0.6} strokeWidth={2} />
              {Array.from({ length: Math.floor((h - 12) / 6) }, (_, j) => (
                <line key={j} x1={x + 3} x2={x + w - 3} y1={y + 8 + j * 6} y2={y + 7 + j * 6} stroke="#2a211c" strokeOpacity={0.22}
                  strokeWidth={1.6} strokeDasharray="3 2" />
              ))}
            </g>
          ))}
        </svg>
        <Etiket t={t} bas={K(0, "processed meat")} metin="PROCESSED MEAT" capa={[860, 850]} konum={[1140, 750]} renk={RENK.koyuYesil} bitis={tGrup - 0.3} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} bas={K(0, "2015")} />
      <div style={{ position: "absolute", left: 1000, width: 860, top: 200, textAlign: "center", opacity: gir(K(0, "reviewing"), tGrup - 0.3),
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 210, lineHeight: 1.15, color: RENK.altin, opacity: gir(K(0, "800")) }}>
          {sayac(t, K(0, "800"), 800, 0.8)}+
        </div>
        <div style={{ fontSize: 40 }}>studies reviewed</div>
        <div style={{ fontSize: 32, fontWeight: 600 }}>red and processed meat</div>
      </div>
      <Baslik t={t} bas={tGrup} metin={b.satirlar[0]} x={1430} y={300} boyut={200} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1000, width: 860, top: 420, textAlign: "center", opacity: gir(tGrup + 0.2),
        fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>processed meat</div>
      <div style={{ ...kart, left: 1120, top: 510, width: 620, padding: "18px 0", textAlign: "center", fontSize: 40,
        opacity: gir(K(1, "sufficient")), border: `4px solid ${RENK.altin}` }}>SUFFICIENT EVIDENCE</div>
      <div style={{ position: "absolute", left: 1430, top: 640, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "14px 36px",
        fontFamily: INTER, fontWeight: 800, fontSize: 38 }}>{b.not}</div>
    </>
  );
};
export default S22;
