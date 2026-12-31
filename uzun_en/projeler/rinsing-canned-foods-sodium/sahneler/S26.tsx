// Sahne 26 — etiket seçimi: düşük sodyumlu konserve yıkanmış yarım fincanın yarısından az; tuzu sen ayarla.
import React from "react";
import { Ortu, Etiket, Hap, Kamera, ANTON, INTER, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (merkez x,y)
const Cip: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number; bitis?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 30, bitis = 1e9,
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

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBir = K(1, "A low sodium"), tYari = K(1, "under half"), tFas = K(1, "rinsed half"), tSon = s.cumleler[2].bas - 0.1;
  const pO = eout(ilerle(t, tBir - 0.15, 0.5)) * sol(t, tSon, 0.5);
  const p1 = eout(ilerle(t, tBir, 0.9)), p2 = eout(ilerle(t, tFas, 0.9));
  const [sc, al] = pop(t, tYari, 0.5);
  const cubuk = (y: number, w: number, renk: string, ad: string, p: number) => (
    <div style={{ position: "absolute", left: 360, top: y, opacity: Math.min(1, p * 3) * sol(t, tSon, 0.5) }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, letterSpacing: 2, marginBottom: 14 }}>{ad}</div>
      <div style={{ width: w * p, height: 110, borderRadius: 16, background: renk }} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(2, "Season")} metin="GARLIC" renk={RENK.altin} capa={[760, 380]} konum={[260, 260]} />
        <Etiket t={t} bas={K(2, "yourself")} metin="LEMON" renk={RENK.altin} capa={[1070, 450]} konum={[1640, 420]} />
        <Etiket t={t} bas={K(2, "how much")} metin="ROSEMARY" renk={RENK.yesil} capa={[1180, 520]} konum={[1640, 620]} />
      </Kamera>
      <Cip t={t} bas={K(0, "label choice")} metin="THE LABEL CHOICE" renk={RENK.altin} x={300} y={80} bitis={tBir - 0.2} />
      <Ortu a={0.95 * pO} />
      {/* "under half" derken boş çerçeve, "rinsed" derken dolu çubuk ve adı */}
      <div style={{ position: "absolute", left: 360, top: 286, width: 1000, height: 110, borderRadius: 16, boxSizing: "border-box",
        border: `4px dashed ${RENK.mercan}`, opacity: al * sol(t, tSon, 0.5) }} />
      {cubuk(230, 1000, RENK.mercan, "THAT RINSED HALF CUP", p2)}
      {cubuk(540, 420, RENK.yesil, "LOW SODIUM CAN · 140 MG OR LESS", p1)}
      <div style={{ position: "absolute", left: 1180, top: 590, transform: `scale(${sc})`, opacity: al * sol(t, tSon, 0.5),
        fontFamily: ANTON, fontSize: 96, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>UNDER HALF</div>
      <div style={{ position: "absolute", left: 360, top: 820, opacity: pO, fontFamily: INTER, fontWeight: 800, fontSize: 24,
        letterSpacing: 4, color: RENK.gri }}>ILLUSTRATIVE</div>
      <Cip t={t} bas={K(2, "you decide")} metin="YOU DECIDE HOW MUCH SALT" renk={RENK.mercan} x={960} y={90} />
    </>
  );
};

export default S26;
