// Sahne 19 — iki grup da güçlendi; içecek ek fayda vermedi.
import React from "react";
import { ANTON, Etiket, Hap, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol, Img, staticFile } from "../kutuphane";

// zamanlı, ortalanmış hap
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string }> = ({ t, bas, bitis = 1e9, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const YAMA: [number, number, number, number, string][] = [
  [1602, 535, 74, 104, "#8b8884"], [1148, 458, 66, 52, "#8b8884"], [480, 662, 56, 100, "#8b8884"],
];

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const c2 = s.cumleler[2].bas;
  const son = K(2, "training");
  const [sc, al] = pop(t, son, 0.55);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1920])}>
        {/* plakalardaki sahte yazılar: görselin bulanık kopyasıyla silinir */}
        {[[1602, 535, 40, 60], [1150, 455, 38, 32], [478, 665, 34, 56]].map(([x, y, rx, ry], i) => (
          <Img key={i} src={staticFile("img/tam/19.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080,
            filter: "blur(9px)", clipPath: `ellipse(${rx}px ${ry}px at ${x}px ${y}px)` }} />
        ))}
        <Etiket t={t} bas={K(0, "Both groups")} capa={[620, 540]} konum={[420, 300]} metin="PROTEIN DRINK" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "Both groups") + 0.2} capa={[1330, 540]} konum={[1500, 300]} metin="PLACEBO" renk={RENK.altin} />
      </Kamera>
      <ZHap t={t} bas={K(0, "stronger")} bitis={c2} x={620} y={110} metin="BOTH STRONGER" />
      <ZHap t={t} bas={K(0, "added muscle")} bitis={c2} x={1300} y={110} metin="BOTH ADDED MUSCLE" />
      <VurguRozet t={t} bas={K(1, "no extra benefit")} bitis={c2} vurgu="NO EXTRA BENEFIT" not="from the protein drink" x={960} y={780}
        genislik={760} boyut={80} renk={RENK.mercan} />
      <div style={{ opacity: eout(ilerle(t, c2, 0.3)) }}>
        <ZHap t={t} bas={K(2, "fairly active")} x={960} y={110} metin="ALREADY FAIRLY ACTIVE MEN" />
      </div>
      <div style={{ position: "absolute", left: 960, top: 850, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 20, padding: "8px 36px", fontFamily: ANTON, fontSize: 58 }}>
        TRAINING DID THE HEAVY LIFTING
      </div>
    </>
  );
};

export default S19;
