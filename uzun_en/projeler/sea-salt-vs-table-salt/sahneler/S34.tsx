// Sahne 34 — Harnack 2017: 450 yetişkin, üç eyalet, evde eklenen tuz örnekleri.
import React from "react";
import { Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// zamanlı hap etiketi (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 24px", fontFamily: INTER, fontWeight: 800,
      fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [90, 55, 1750])}>
        {/* peynirdeki sahte yazı kapatılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="980,315 1024,299 1090,341 1055,356" fill="#F3DF98" stroke="#F3DF98" strokeWidth={6} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(1, "samples")} capa={[520, 340]} konum={[250, 250]} metin="SALT SAMPLES" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "diets")} capa={[1110, 380]} konum={[1560, 240]} metin="DIETS TRACKED" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <VurguRozet t={t} bas={K(0, "450")} vurgu="450" not="adults" x={1680} y={360} genislik={300} />
      <ZHap t={t} bas={K(0, "Alabama")} metin="ALABAMA" x={1680} y={620} renk={RENK.lacivert} />
      <ZHap t={t} bas={K(0, "California")} metin="CALIFORNIA" x={1680} y={710} renk={RENK.lacivert} />
      <ZHap t={t} bas={K(0, "Minnesota")} metin="MINNESOTA" x={1680} y={800} renk={RENK.lacivert} />
    </>
  );
};

export default S34;
