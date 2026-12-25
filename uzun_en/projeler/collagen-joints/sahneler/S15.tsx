// Sahne 15 — 250 kişi, günde 10 g kolajen ya da plasebo, 6 ay; hidrolize = küçük parçalar.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAy = K(0, "for six"), tHid = K(1, "Hydrolyzed"), tKir = K(1, "broken");
  const aAy = eout(ilerle(t, tAy, 0.4)) * sol(t, tHid);
  const aH = eout(ilerle(t, tHid + 0.45, 0.4));
  const k = eout(ilerle(t, tKir, 1.0));
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "hydrolyzed collagen")} capa={[380, 650]} konum={[380, 960 - 40]} metin="COLLAGEN" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "placebo")} capa={[780, 650]} konum={[800, 960 - 40]} metin="PLACEBO" renk={RENK.koyuYesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <BaslikBlok t={t} bas={K(0, "250")} satirlar={b.satirlar} x={1440} y={200} boyut={120} hiza="orta" />
      <Not t={t} bas={K(0, "knee osteoarthritis")} metin="with knee osteoarthritis" x={1440} y={285} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(0, "10 grams")} bitis={tHid} vurgu={b.vurgu!} not={b.not} x={1440} y={370} genislik={580} boyut={130} />
      {aAy > 0 && (
        <div style={{ position: "absolute", left: 1440, top: 670, transform: "translateX(-50%)", opacity: aAy, display: "flex", gap: 16 }}>
          {[1, 2, 3, 4, 5, 6].map((m) => {
            const [sc, al] = pop(t, tAy + (m - 1) * 0.09, 0.35);
            return (
              <div key={m} style={{ width: 80, height: 80, borderRadius: 18, background: RENK.koyuYesil, color: "#fff", transform: `scale(${sc})`,
                opacity: al, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>{m}</div>
            );
          })}
        </div>
      )}
      {aH > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aH }}>
          <rect x={1100} y={400} width={690} height={340} rx={28} fill="#FCF8EC" stroke={RENK.altin} strokeWidth={4} />
          <text x={1445} y={470} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 3, fill: RENK.lacivert }}>HYDROLYZED</text>
          {[0, 1, 2, 3].map((g) => {
            const x0 = 1230 + g * 108 + (g - 1.5) * 44 * k, y = 575 + (g % 2 ? 26 : -26) * k;
            return (
              <g key={g}>
                {g < 3 && <line x1={x0 + 72} y1={575} x2={x0 + 108} y2={575} stroke={RENK.lacivert} strokeWidth={7} opacity={1 - ilerle(t, tKir, 0.25)} />}
                <line x1={x0} y1={y} x2={x0 + 72} y2={y} stroke={RENK.lacivert} strokeWidth={7} />
                {[0, 1, 2].map((i) => <circle key={i} cx={x0 + i * 36} cy={y} r={17} fill={RENK.altin} stroke={RENK.lacivert} strokeWidth={3} />)}
              </g>
            );
          })}
          <text x={1445} y={695} textAnchor="middle" opacity={eout(ilerle(t, K(1, "smaller pieces"), 0.4))}
            style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.koyuYesil }}>already in smaller pieces</text>
        </svg>
      )}
    </>
  );
};

export default S15;
