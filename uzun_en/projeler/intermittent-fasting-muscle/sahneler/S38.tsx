// Sahne 38 — haftada 3 gün, 12–24 hafta: diyetle yağsız doku kaybının ~%93'ü önlendi.
import React from "react";
import { pop, BaslikBlok, Hap, Kamera, INTER, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, Etiket } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string }> = ({ t, bas, metin, x, y, renk = RENK.altin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tK = K(0, "lean tissue loss");
  const pA = eout(ilerle(t, tK, 0.8));
  const pB = eout(ilerle(t, K(0, "dieting alone"), 0.8));
  const cubuk = (y: number, ad: string, w: number, renk: string, a: number) => (
    <div style={{ opacity: a, position: "absolute", left: 1040, top: y, fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>
      {ad}
      <div style={{ height: 34, width: w * a, background: renk, borderRadius: 8, marginTop: 8 }} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [40, 24, 1830], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Training")} capa={[480, 490]} renk={RENK.altin} konum={[520, 190]} metin="STRENGTH TRAINING" />
      </Kamera>
      <ZHap t={t} bas={K(0, "three times a week")} metin="3× A WEEK" x={1210} y={150} />
      <ZHap t={t} bas={K(0, "twelve to 24 weeks")} metin="12–24 WEEKS" x={1600} y={150} />
      <BaslikBlok t={t} bas={K(0, "prevented")} satirlar={b.satirlar} x={1400} y={270} boyut={84} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "93")} vurgu={`≈ ${b.vurgu}`} not={b.not} x={1400} y={350} genislik={520} boyut={150} />
      {cubuk(680, "LEAN LOSS: DIETING ALONE", 720, RENK.mercan, pB)}
      {cubuk(790, "LEAN LOSS: WITH TRAINING", 720 * 0.07, RENK.yesil, pA > 0 ? pB : 0)}
    </>
  );
};

export default S38;
