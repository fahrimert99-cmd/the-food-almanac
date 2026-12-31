// Sahne 43
import React from "react";
import { Baslik, Hap, INTER, ANTON, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Senkron hap (ekran koordinatı, x/y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t23 = K(0, "2,300");
  const [sc, al] = pop(t, t23 - 0.0, 0.5);
  const ok = eout(ilerle(t, K(0, "moving toward"), 0.8));
  const cikis = K(0, "advises") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])} />
      <Baslik t={t} bas={K(0, "2025")} bitis={cikis} metin="2025 GUIDELINE" x={1430} y={330} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <H t={t} bas={K(0, "American Heart")} bitis={cikis} x={1430} y={470} metin="HEART ASSOCIATION" renk={RENK.mercan} />
      <H t={t} bas={K(0, "American College")} bitis={cikis} x={1430} y={560} metin="COLLEGE OF CARDIOLOGY" renk={RENK.altin} />
      <Baslik t={t} bas={K(0, "advises")} metin={b.satirlar[0]} x={1430} y={160} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1430, top: 260, width: 460, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "8px 0 16px" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: RENK.lacivert }}>STAY UNDER</div>
        <div style={{ fontFamily: ANTON, fontSize: 100, lineHeight: 1.1, color: RENK.lacivert }}>2,300</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>milligrams a day</div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {ok > 0 && (
          <g stroke={RENK.altin} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none">
            <line x1={1430} y1={525} x2={1430} y2={525 + 90 * ok} />
            <polyline points={`1400,${495 + 90 * ok} 1430,${525 + 90 * ok} 1460,${495 + 90 * ok}`} />
          </g>
        )}
      </svg>
      <VurguRozet t={t} bas={K(0, "1,500")} vurgu={b.vurgu!} not={b.not} x={1430} y={650} boyut={130} genislik={520} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S43;
