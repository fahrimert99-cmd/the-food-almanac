// Sahne 16 — altı kat su + süzme: inorganik arsenik yaklaşık %45 azaldı.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Ölçü kabı simgesi: su (mavi) ya da pirinç (krem)
const Kap: React.FC<{ t: number; bas: number; x: number; y: number; dolgu: string }> = ({ t, bas, x, y, dolgu }) => {
  const [sc, al] = pop(t, bas, 0.4);
  if (al <= 0) return null;
  return (
    <svg width={80} height={96} viewBox="0 0 80 96" style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})` }}>
      <path d="M 10 8 L 70 8 L 62 88 L 18 88 Z" fill="#FCF8EC" />
      <path d="M 13 36 L 67 36 L 62 88 L 18 88 Z" fill={dolgu} />
      <path d="M 10 8 L 70 8 L 62 88 L 18 88 Z" fill="none" stroke="#1B2A41" strokeWidth={4} strokeLinejoin="round" />
    </svg>
  );
};

// Zamanlı hap: x,y = merkez
const Cip: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSix = K(0, "six cups"), tPirinc = K(0, "per cup");
  const [sc, al] = pop(t, tPirinc, 0.4);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [50, 40, 1780])}>
        {/* süzgecin yanındaki karalama */}
        <div style={{ position: "absolute", left: 950, top: 620, width: 50, height: 50,
          background: `radial-gradient(circle, ${kagit(1)} 0%, ${kagit(1)} 60%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "drained")} capa={[850, 800]} konum={[970, 915]} metin="DRAIN IT OFF" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "much more")} satirlar={["6 CUPS", "OF WATER"]} x={1500} y={170} boyut={104} hiza="orta" />
      {[0, 1, 2, 3, 4, 5].map((i) => <Kap key={i} t={t} bas={tSix + i * 0.14} x={1150 + i * 86} y={380} dolgu="#8FB8CF" />)}
      {al > 0 && (
        <div style={{ position: "absolute", left: 1690, top: 402, fontFamily: INTER, fontWeight: 800, fontSize: 44, color: RENK.altin, opacity: al }}>:</div>
      )}
      <Kap t={t} bas={tPirinc} x={1730} y={380} dolgu="#E8D9AE" />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1150, top: 488, width: 660, display: "flex", justifyContent: "space-between", fontFamily: INTER,
          fontWeight: 800, fontSize: 24, color: RENK.lacivert, opacity: al, transform: `scale(${sc})` }}>
          <span style={{ width: 510, textAlign: "center" }}>WATER</span><span style={{ width: 80, textAlign: "center" }}>RICE</span>
        </div>
      )}
      <VurguRozet t={t} bas={K(0, "fell")} vurgu="–45%" not="inorganic arsenic" x={1500} y={555} renk={RENK.koyuYesil} boyut={140} genislik={460} />
      <Cip t={t} bas={K(0, "long-grain")} metin="LONG-GRAIN" x={1350} y={870} renk={RENK.altin} />
      <Cip t={t} bas={K(0, "basmati")} metin="BASMATI" x={1660} y={870} renk={RENK.altin} />
    </>
  );
};

export default S16;
