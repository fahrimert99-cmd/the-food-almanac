// Sahne 24 — en yüksek doz ≈180 kiraz; gönüllülerin yarısı allopurinol alıyordu.
import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Yari: React.FC<{ t: number; bas: number; metin: string; y: number; renk: string; sag: boolean }> = ({ t, bas, metin, y, renk, sag }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1345, top: y, width: 535, transform: `scale(${sc})`, opacity: al, display: "flex",
      alignItems: "center", gap: 20, background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 22, padding: "16px 22px",
      boxSizing: "border-box", boxShadow: "0 8px 22px rgba(48,40,34,0.14)", fontFamily: INTER, fontWeight: 800, fontSize: 28,
      color: RENK.murekkep, whiteSpace: "nowrap" }}>
      {/* yarısı dolu daire */}
      <svg width={52} height={52} viewBox="0 0 52 52" style={{ flex: "none" }}>
        <circle cx={26} cy={26} r={23} fill="none" stroke={renk} strokeWidth={4} />
        <path d={sag ? "M26 3 A23 23 0 0 1 26 49 Z" : "M26 3 A23 23 0 0 0 26 49 Z"} fill={renk} />
      </svg>
      {metin}
    </div>
  );
};

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  const a = eout(ilerle(t, K(2, "with and without"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      <Baslik t={t} bas={K(0, "highest dose")} metin={b?.satirlar[0] ?? "TOP DOSE"} x={1580} y={185} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "180")} vurgu={b?.vurgu ?? "≈180"} not={b?.not} x={1580} y={268} genislik={440} boyut={130} />
      <Yari t={t} bas={K(1, "Half of the volunteers")} metin="HALF: ALLOPURINOL" y={560} renk={RENK.koyuYesil} sag={false} />
      <Yari t={t} bas={K(1, "half took no")} metin="HALF: NO URATE MEDICINE" y={680} renk={RENK.altin} sag />
      <div style={{ position: "absolute", left: 1345, width: 535, top: 815, textAlign: "center", opacity: a,
        transform: `translateY(${(1 - a) * 12}px)`, fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2,
        color: RENK.koyuYesil, borderTop: `4px solid ${RENK.altin}`, paddingTop: 16 }}>WITH vs. WITHOUT</div>
    </>
  );
};

export default S24;
