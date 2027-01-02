// Sahne 21 — 24 saatlik takip: gün boyu çok ölçüm / muayenede tek ölçüm (temsili şema).
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, random } from "../kutuphane";

const X0 = 1210, X1 = 1830;
const N = 28;
const nokta = (i: number, y: number): [number, number] => [X0 + 30 + ((X1 - X0 - 60) * i) / (N - 1), y + (random(`s21-${i}`) - 0.5) * 70];

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGun = K(0, "around the clock"), tYontem = K(1, "thorough"), tOfis = K(1, "single reading"), tZip = K(1, "jump");
  const a1 = eout(ilerle(t, tGun, 0.5)), a2 = eout(ilerle(t, tOfis, 0.5));
  const cizim = ilerle(t, tGun + 0.2, 2.0);
  const pz = eout(ilerle(t, tZip, 1.3));
  const kart = (y: number, a: number): React.CSSProperties => ({ position: "absolute", left: X0 - 20, top: y, width: X1 - X0 + 40, height: 240,
    opacity: a, background: "#FCF8EC", border: `3px solid ${RENK.lacivert}`, borderRadius: 24, boxShadow: "0 10px 26px rgba(48,40,34,0.14)" });
  const yazi: React.CSSProperties = { position: "absolute", left: 28, top: 16, fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert };
  // tek ölçümün dakikadan dakikaya oynaması
  const zY = (i: number) => 795 + (i === 0 ? 0 : [-46, 30, -18, 44, -38, 16][i - 1]);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(0, "wearable")} capa={[420, 320]} konum={[290, 180]} metin="WEARABLE MONITOR" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={tGun} metin={s.meta.baslik?.satirlar[0] ?? ""} x={1520} y={190} boyut={124} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={tGun + 0.3} metin={s.meta.baslik?.not ?? ""} x={1520} y={270} boyut={34} hiza="orta" genislik={600} />
      <div style={kart(370, a1)}><div style={{ ...yazi, color: tYontem <= t ? RENK.koyuYesil : RENK.lacivert }}>ALL DAY AND NIGHT</div></div>
      <div style={kart(660, a2)}><div style={yazi}>ONE OFFICE READING</div></div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: N }, (_, i) => {
          if (cizim * N <= i) return null;
          const [x, y] = nokta(i, 520);
          return <circle key={i} cx={x} cy={y} r={9} fill={RENK.yesil} />;
        })}
        <g opacity={a2}>
          {pz > 0 && (
            <polyline points={Array.from({ length: 7 }, (_, i) => `${1520 + (i - 3) * 80 * pz},${zY(i)}`).join(" ")}
              fill="none" stroke={RENK.mercan} strokeWidth={4} strokeDasharray="10 8" opacity={pz} />
          )}
          {Array.from({ length: 7 }, (_, i) => (
            <circle key={i} cx={1520 + (i - 3) * 80 * pz} cy={zY(0) + (zY(i) - zY(0)) * pz} r={i === 0 ? 16 : 11}
              fill={RENK.mercan} opacity={i === 0 ? 1 : pz * 0.75} />
          ))}
        </g>
      </svg>
      <div style={{ position: "absolute", left: X0 - 20, top: 915, width: X1 - X0 + 40, textAlign: "right", opacity: a1,
        fontFamily: INTER, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S21;
