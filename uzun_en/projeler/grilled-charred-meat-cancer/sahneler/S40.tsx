import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTava = K(0, "pan frying"), tCevir = K(0, "turning meat"), tIsi = K(0, "high heat"), tAz = K(0, "substantially reduce");
  const [sc, al] = pop(t, tTava, 0.5);
  const a = al * sol(t, tCevir - 0.4);
  const ok = eout(ilerle(t, tCevir + 0.2, 0.9));
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        {/* etin çevresinde dönen iki ok */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={ok > 0 ? 1 : 0}>
          {[0, 180].map((d) => (
            <g key={d} transform={`translate(970 700) scale(1 0.55) rotate(${d + 30 * Math.max(0, t - tCevir)})`}>
              <path d="M -410 0 A 410 410 0 0 1 205 -355" fill="none" stroke={RENK.altin} strokeWidth={16} strokeLinecap="round"
                pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ok} />
              <path d="M 180 -400 L 245 -332 L 152 -306" fill="none" stroke={RENK.altin} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={ok > 0.95 ? 1 : 0} />
            </g>
          ))}
        </svg>
        <Etiket t={t} bas={tIsi} capa={[800, 900]} konum={[320, 900]} metin="HIGH HEAT" renk={RENK.mercan} />
      </Kamera>
      {a > 0 && (
        <div style={{ position: "absolute", left: 340, top: 560, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
          <Hap metin="THAT STUDY: PAN FRYING" renk={RENK.altin} />
        </div>
      )}
      <BaslikBlok t={t} bas={tCevir} satirlar={["KEEP", "TURNING"]} x={60} y={480} boyut={108} />
      <VurguRozet t={t} bas={tAz} vurgu="↓ HCAs" not="can substantially reduce formation" x={1610} y={440} genislik={470} boyut={96} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "National Cancer")} />
    </>
  );
};

export default S40;
