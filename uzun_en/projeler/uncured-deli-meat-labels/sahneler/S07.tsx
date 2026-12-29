// Sahne 7 — nitrat → (bakteri) → nitrit → et kürlenir; hazır dönüştürülmüş toz.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, random } from "../kutuphane";

const X = 1480;

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const adim = (bas: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: X, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={36} />
      </div>
    );
  };
  const tBak = K(0, "bacteria"), tNit = K(0, "nitrite"), tKur = K(1, "cures");
  const ok = (bas: number, y1: number, y2: number) => {
    const p = eout(ilerle(t, bas, 0.5));
    return p > 0 ? (
      <g>
        <line x1={X} y1={y1} x2={X} y2={y1 + (y2 - y1) * p} stroke={RENK.altin} strokeWidth={8} strokeLinecap="round" />
        <polygon points={`${X - 16},${y2} ${X + 16},${y2} ${X},${y2 + 18}`} fill={RENK.altin} opacity={p} />
      </g>
    ) : null;
  };
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(2, "celery powder")} capa={[730, 505]} konum={[300, 200]} metin="CELERY POWDER" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.15} satirlar={["CELERY TO", "NITRITE"]} x={X} y={160} boyut={96} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {ok(K(0, "nitrate") + 0.25, 448, 548)}
        {ok(tKur - 0.2, 622, 678)}
        {Array.from({ length: 7 }, (_, k) => {
          const [sc, al] = pop(t, tBak + k * 0.08, 0.4);
          const x = X + 48 + random(`b${k}x`) * 90 + Math.sin(t * 1.6 + k) * 5;
          const y = 462 + k * 12 + Math.cos(t * 1.3 + k) * 4;
          return (
            <rect key={k} x={x} y={y} width={30 * sc} height={13 * sc} rx={6.5} fill={RENK.yesil} opacity={al}
              transform={`rotate(${random(`b${k}r`) * 180} ${x + 15} ${y + 6})`} />
          );
        })}
      </svg>
      <Not t={t} bas={tBak} metin="bacteria" x={X - 190} y={478} boyut={30} agirlik={800} renk={RENK.koyuYesil} />
      {adim(K(0, "nitrate"), 410, "NITRATE", RENK.yesil)}
      {adim(tNit, 590, "NITRITE", RENK.mercan)}
      {adim(tKur, 732, "CURES THE MEAT", RENK.altin)}
      <Not t={t} bas={K(1, "much as")} metin="much like the factory-made version" x={X} y={780} hiza="orta" genislik={700} boyut={28} />
      <VurguRozet t={t} bas={K(2, "already")} vurgu="PRE-CONVERTED" not="some makers buy it ready" x={X} y={826} genislik={520} boyut={54} renk={RENK.koyuYesil} />
    </>
  );
};

export default S07;
