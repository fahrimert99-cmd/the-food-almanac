// Sahne 26 — buzdağı marul çalışması: 1 sirke : 2 su, 5 dk karıştırma.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// ölçü kabındaki anlamsız yazıları kâğıt yamayla kapatır
const Yama = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs><filter id="yama26" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter></defs>
    <path d="M1166 478 L1200 455 L1640 455 L1660 930 L1215 930 L1215 830 L1192 640 L1178 565 Z" fill="#F5F3ED" filter="url(#yama26)" />
    <rect x={1178} y={470} width={454} height={435} fill="#F5F3ED" />
    <linearGradient id="golge26"><stop offset="0" stopColor="#F5F3ED" stopOpacity="0" /><stop offset="1" stopColor="#F5F3ED" /></linearGradient>
    <rect x={1100} y={770} width={80} height={170} fill="url(#golge26)" />
    <ellipse cx={1190} cy={505} rx={14} ry={34} fill="#F5F3ED" />
  </svg>
);

const Parca: React.FC<{ t: number; bas: number; ad: string; renk: string; x: number }> = ({ t, bas, ad, renk, x }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 380, width: 160, transform: `translateX(-50%) scale(${sc})`, opacity: al, textAlign: "center" }}>
      <svg width={120} height={160} viewBox="0 0 120 160">
        <path d="M60 8 C75 45 112 75 112 104 A52 52 0 0 1 8 104 C8 75 45 45 60 8 Z" fill={renk} stroke={RENK.murekkep} strokeWidth={5} />
      </svg>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert, letterSpacing: 1.5 }}>{ad}</div>
    </div>
  );
};

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMarul = K(0, "iceberg lettuce"), tBir = K(0, "one part vinegar"), tIki = K(0, "two parts water");
  const tBes = K(1, "five minutes"), tKes = K(1, "it cut"), [so, ao] = pop(t, tBir, 0.5);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [20, 12, 1870], [60, 36, 1790])}>
        <Yama />
        <Etiket t={t} bas={tMarul} capa={[740, 340]} konum={[310, 560]} metin="ICEBERG LETTUCE" renk={RENK.koyuYesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1520, top: 270, transform: `translateX(-50%) scale(${so})`, opacity: ao,
        fontFamily: ANTON, fontSize: 70, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>ABOUT 1 : 2</div>
      <Parca t={t} bas={tBir} ad="VINEGAR" renk="#D9A441" x={1340} />
      <Parca t={t} bas={tIki} ad="WATER" renk="#A9CBD6" x={1540} />
      <Parca t={t} bas={tIki + 0.2} ad="WATER" renk="#A9CBD6" x={1710} />
      <VurguRozet t={t} bas={tBes} vurgu="5 MIN" not="of stirring" x={1520} y={625} genislik={360} boyut={92} />
      <VurguRozet t={t} bas={tKes} vurgu="E. COLI ↓" not="cut dramatically" x={1520} y={805} genislik={420} boyut={62} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S26;
