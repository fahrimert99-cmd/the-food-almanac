// Sahne 30 — sıkı sebzeler: aynı 1 inç kuralı; yalnızca küçük lekeler.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKucuk = K(2, "small spots"), tAt = K(3, "covers");
  const hap = (bas: number, bitis: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 960, top: 912, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis),
        background: renk, color: "#fff", borderRadius: 999, padding: "14px 36px", fontFamily: INTER, fontWeight: 800, fontSize: 36,
        letterSpacing: 2, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.24)" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {/* bıçaktaki sahte yazılar örtülür */}
          <defs>
            <linearGradient id="celik30" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#EDEDE8" /><stop offset="100%" stopColor="#B9BBB6" />
            </linearGradient>
          </defs>
          <polygon points="645,829 705,788 770,755 870,718 995,678 1127,644 1190,695 1170,705 1070,737 945,772 820,805 720,822" fill="url(#celik30)" />
          <path d="M 652 827 L 850 778 L 1183 694" fill="none" stroke="#8E908C" strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={K(0, "carrots")} capa={[470, 570]} konum={[260, 450]} metin="CARROTS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "cabbage")} capa={[960, 290]} konum={[960, 130]} metin="CABBAGE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "bell")} capa={[1360, 450]} konum={[1650, 540]} metin="BELL PEPPER" renk={RENK.lacivert} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "one inch")} vurgu="1 INCH" not="same rule for firm produce" x={260} y={120} genislik={420} />
      <Baslik t={t} bas={K(1, "dense")} metin="DENSE FLESH" x={1860} y={230} boyut={82} renk={RENK.koyuYesil} hiza="sag" />
      <Not t={t} bas={K(1, "harder")} metin="harder for mold to get in" x={1860} y={290} hiza="sag" genislik={560} boyut={34} />
      {hap(tKucuk, tAt - 0.25, "FOR SMALL SPOTS", RENK.lacivert)}
      {hap(tAt, 1e9, "MOLD COVERS IT? THROW IT OUT", RENK.mercan)}
    </>
  );
};

export default S30;
