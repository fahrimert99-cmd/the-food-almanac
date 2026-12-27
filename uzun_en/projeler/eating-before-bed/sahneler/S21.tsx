// Sahne 21 — yatmadan 4 saat ve 1 saat önce: zaman çizgisi.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Y = 700, YATMA = 1760, SAAT = 150;

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDort = K(0, "four hours"), tYat = K(0, "bedtime"), tBir = K(1, "one hour");
  const aC = eout(ilerle(t, 0.2, 0.8));
  const nokta = (saat: number, bas: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    const x = YATMA - saat * SAAT;
    return (
      <g opacity={al}>
        <circle cx={x} cy={Y} r={28 * sc} fill={renk} stroke={RENK.kagitAcik} strokeWidth={6} />
        <text x={x} y={Y - 52} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 54, fill: renk }}>{saat} H</text>
      </g>
    );
  };
  const [sy, ay] = pop(t, tYat, 0.5);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(0, "drink")} capa={[300, 660]} konum={[240, 480]} metin="SUGAR DRINK" renk={RENK.altin} boyut={30} />
      </Kamera>
      <Baslik t={t} bas={tDort} metin="4 HOURS" x={1440} y={250} boyut={150} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tBir} metin="VS 1 HOUR" x={1440} y={430} boyut={150} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={tYat} metin="before bedtime" x={1440} y={530} boyut={40} hiza="orta" genislik={600} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={1100} y1={Y} x2={1100 + (YATMA - 1100) * aC} y2={Y} stroke={RENK.murekkep} strokeWidth={5} strokeLinecap="round" />
        {nokta(4, tDort, RENK.koyuYesil)}
        {nokta(1, tBir, RENK.mercan)}
        <g opacity={ay}>
          <rect x={YATMA - 7} y={Y - 34 * sy} width={14} height={68 * sy} rx={6} fill={RENK.lacivert} />
          <text x={YATMA} y={Y + 78} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>BEDTIME</text>
        </g>
      </svg>
    </>
  );
};

export default S21;
