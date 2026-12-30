// Sahne 14 — 1–2 hafta sonra üç noktadan örnek.
import React from "react";
import { Etiket, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYan = K(0, "a point");
  const pY = eout(ilerle(t, tYan, 0.7));
  const pA = eout(ilerle(t, K(0, "underneath"), 0.6));
  const halka = (bas: number, x: number, y: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return <circle cx={x} cy={y} r={38 * sc} fill="none" stroke={renk} strokeWidth={8} strokeDasharray="14 9" opacity={al} />;
  };
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {halka(K(0, "moldy spot"), 390, 470, RENK.mercan)}
          {/* lekenin altı: aynı yerde, derinlikte (kesikli ikinci halka) */}
          <circle cx={390} cy={495} r={160} fill="none" stroke={RENK.altin} strokeWidth={8} strokeDasharray="18 12" opacity={pA} />
          <line x1={430} y1={470} x2={430 + 390 * pY} y2={470} stroke={RENK.lacivert} strokeWidth={6} strokeDasharray="14 9" opacity={pY} />
          {halka(tYan + 0.5, 860, 470, RENK.lacivert)}
        </svg>
        <Etiket t={t} bas={K(0, "moldy spot") + 0.1} capa={[390, 470]} konum={[420, 190]} metin="1 · MOLDY SPOT" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(0, "underneath")} capa={[430, 650]} konum={[720, 770]} metin="2 · RIGHT UNDERNEATH" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "over an inch")} capa={[860, 470]} konum={[1420, 350]} metin="3 · OVER 1 INCH AWAY" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "one")} vurgu="1–2 WEEKS" not="of growth, then sampling" x={1450} y={640} boyut={84} genislik={430} />
    </>
  );
};

export default S14;
