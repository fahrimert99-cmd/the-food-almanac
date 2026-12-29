// Sahne 10 — endişe: sert parçalar kesecikleri tahriş eder mi? Sağda liste, sonra şematik kesecik.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.3;
  const aD = eout(ilerle(t, c[1].bas, 0.6));
  const tHull = K(1, "popcorn hull"), tSeed = K(1, "seed");
  const pH = einout(ilerle(t, tHull + 0.2, 2.6));
  const pS = einout(ilerle(t, tSeed + 0.2, 2.0));
  // parça: bağırsak boşluğundan kesecik ağzına, sonra içine
  const yol = (p: number, x0: number, x1: number, y1: number) =>
    [x0 + (x1 - x0) * p, 530 + (y1 - 530) * p * p] as const;
  const [hx, hy] = yol(pH, 1130, 1420, 722);
  const [sx, sy] = yol(pS, 1750, 1492, 735);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1860])}>
        <Etiket t={t} bas={tHull} capa={[555, 590]} konum={[270, 500]} metin="POPCORN" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "hard little bits") - 0.3} satirlar={["STUCK IN", "A POUCH?"]} x={1460} y={190} boyut={110} hiza="orta" />
      <Not t={t} bas={K(0, "worry")} bitis={cikis} metin="THE WORRY" x={1180} y={440} boyut={34} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1180} y={510} aralik={92} boyut={38} isaret="nokta" genislik={640} ogeler={[
        { bas: K(0, "damage"), metin: "DAMAGE", renk: RENK.mercan, bitis: cikis },
        { bas: K(0, "irritate"), metin: "IRRITATION", renk: RENK.mercan, bitis: cikis },
        { bas: K(0, "inflammation"), metin: "INFLAMMATION", renk: RENK.mercan, bitis: cikis },
        { bas: K(0, "bleeding"), metin: "BLEEDING", renk: RENK.mercan, bitis: cikis },
      ]} />
      {aD > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aD }}>
          {/* kesecikli bağırsak duvarı */}
          <path d="M 1040 640 L 1360 640 C 1390 660 1330 790 1460 800 C 1590 790 1530 660 1560 640 L 1880 640 L 1880 700 L 1610 700 C 1610 790 1570 858 1460 862 C 1350 858 1310 790 1310 700 L 1040 700 Z"
            fill="#E6B3A6" stroke={RENK.murekkep} strokeWidth={5} strokeLinejoin="round" />
          <text x={1460} y={918} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, fill: RENK.lacivert }}>POUCH</text>
          <g transform={`translate(${hx} ${hy}) rotate(${pH * 140})`} opacity={eout(ilerle(t, tHull, 0.3))}>
            <path d="M -30 8 C -30 -22 6 -34 30 -14 C 14 -14 -4 0 -8 22 C -18 24 -28 20 -30 8 Z" fill="#E2B04A" stroke={RENK.murekkep} strokeWidth={4} />
          </g>
          <g transform={`translate(${sx} ${sy}) rotate(${-pS * 120})`} opacity={eout(ilerle(t, tSeed, 0.3))}>
            <ellipse rx={22} ry={13} fill="#8A9A6A" stroke={RENK.murekkep} strokeWidth={4} />
          </g>
          <text x={1860} y={950} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      )}
    </>
  );
};

export default S10;
