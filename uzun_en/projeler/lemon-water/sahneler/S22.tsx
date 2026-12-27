// Sahne 22 — limon suyu: şeker tepesi daha düşük ve daha geç; çay fark yaratmadı.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, einout, eout, ilerle, kameraYolu,
  kelimeZamani, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tLimon = K(0, "lemon juice"), t30 = K(0, "30 percent"), tSu = K(0, "water"), tGec = K(0, "arrived"), tYarim = K(0, "more than half");
  const tCay = K(1, "Tea");
  const a = eout(ilerle(t, 0.15, 0.5));
  const pS = einout(ilerle(t, 0.4, 1.6)), pL = einout(ilerle(t, tLimon, 2.0));
  // temsili eğriler: limon tepesi %30 daha alçak ve daha sağda
  const x0 = 1210, y0 = 660, H = 250;
  const su = `M ${x0} ${y0} C ${x0 + 90} ${y0}, ${x0 + 100} ${y0 - H}, ${x0 + 200} ${y0 - H} C ${x0 + 300} ${y0 - H}, ${x0 + 370} ${y0 - 40}, ${x0 + 600} ${y0 - 20}`;
  const lm = `M ${x0} ${y0} C ${x0 + 150} ${y0}, ${x0 + 200} ${y0 - H * 0.7}, ${x0 + 330} ${y0 - H * 0.7} C ${x0 + 450} ${y0 - H * 0.7}, ${x0 + 500} ${y0 - 60}, ${x0 + 600} ${y0 - 36}`;
  const aOk = eout(ilerle(t, tGec, 0.6));
  const [sc, al] = pop(t, tCay, 0.5);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 40, 1920], [50, 70, 1800])}>
        <Etiket t={t} bas={tLimon} capa={[790, 500]} konum={[800, 360]} metin="LEMON JUICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "blood sugar")} capa={[450, 620]} konum={[280, 390]} metin="BREAD" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "blood sugar")} metin={b.satirlar[0]} x={1510} y={180} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
        <polyline points={`${x0},${y0 - H - 50} ${x0},${y0} ${x0 + 620},${y0}`} fill="none" stroke={RENK.murekkep} strokeWidth={4} />
        <text x={x0 - 22} y={y0 - 140} transform={`rotate(-90 ${x0 - 22} ${y0 - 140})`} textAnchor="middle"
          style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, fill: RENK.lacivert }}>blood sugar</text>
        <text x={x0 + 620} y={y0 + 34} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, fill: RENK.lacivert }}>time →</text>
        <text x={x0 + 620} y={y0 - H - 34} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 18, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        <path d={su} fill="none" stroke={RENK.lacivert} strokeOpacity={0.55} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pS} />
        {pL > 0 && <path d={lm} fill="none" stroke={RENK.altin} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pL} />}
        <text x={x0 + 200} y={y0 - H - 18} textAnchor="middle" opacity={eout(ilerle(t, tSu, 0.4))}
          style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>WATER</text>
        <text x={x0 + 420} y={y0 - H * 0.7 - 20} textAnchor="middle" opacity={eout(ilerle(t, t30, 0.4))}
          style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.altin }}>LEMON</text>
        {/* tepe kayması oku */}
        <g opacity={aOk}>
          <line x1={x0 + 200} y1={y0 - 70} x2={x0 + 200 + 130 * aOk} y2={y0 - 70} stroke={RENK.mercan} strokeWidth={6} />
          <path d={`M ${x0 + 312 + 2} ${y0 - 84} L ${x0 + 334} ${y0 - 70} L ${x0 + 314} ${y0 - 56}`} fill="none" stroke={RENK.mercan} strokeWidth={6} />
        </g>
      </svg>
      <VurguRozet t={t} bas={t30} vurgu={b.vurgu!} not="lower peak than with water" x={1350} y={730} genislik={310} boyut={84} />
      <VurguRozet t={t} bas={tYarim} vurgu="30+ MIN" not="later peak" x={1690} y={730} genislik={300} boyut={84} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 620, top: 860, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="TEA: NO DIFFERENCE" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S22;
