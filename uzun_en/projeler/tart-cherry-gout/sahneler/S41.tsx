// Sahne 41 — iltihap göstergesi: gruplar başta çok farklıydı (temsili).
import React from "react";
import { Hap, Ikon, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number }> = ({ t, bas, bitis = 1e9, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  ) : null;
};

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const p = eout(ilerle(t, K(1, "started far apart"), 0.8));
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 17, 1860])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {p > 0 && (
            <g stroke={RENK.mercan} strokeWidth={5} fill="none" opacity={p}>
              <line x1={680} y1={208} x2={680 + 420 * p} y2={208} strokeDasharray="14 10" />
              <line x1={1330} y1={416} x2={1330 - 280 * p} y2={416} strokeDasharray="14 10" />
              <line x1={1080} y1={220} x2={1080} y2={404} />
              <polyline points="1064,240 1080,218 1096,240" />
              <polyline points="1064,384 1080,406 1096,384" />
            </g>
          )}
        </svg>
        <ZHap t={t} bas={K(1, "far apart")} metin="FAR APART AT START" x={1330} y={270} />
      </Kamera>
      <Not t={t} bas={K(0, "marker")} metin="INFLAMMATION MARKER" x={960} y={60} hiza="orta" boyut={46} agirlik={800} />
      <Ikon t={t} bas={K(0, "looked better")} bitis={K(1, "However")} ad="onay" x={820} y={160} boyut={76} />
      <Not t={t} bas={K(0, "looked better")} bitis={K(1, "However")} metin="looked better" x={880} y={136} boyut={36} />
      <Not t={t} bas={K(1, "hard to read")} metin="HARD TO READ" x={1540} genislik={500} y={330} hiza="orta" boyut={40} agirlik={800} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 56, top: 200, opacity: p, fontFamily: INTER, fontWeight: 800, fontSize: 22,
        letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S41;
