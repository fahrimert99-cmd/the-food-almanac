// Sahne 6 — sürekli yenilenme: yıkım ve yapım.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Basit terazi: yaş ilerledikçe yıkım kefesi ağır basar.
const Terazi: React.FC<{ a: number; egim: number }> = ({ a, egim }) => {
  const cx = 1530, cy = 610, L = 220, r = (egim * Math.PI) / 180;
  const uc = (y: number) => [cx + y * L * Math.cos(r), cy + y * L * Math.sin(r)] as const;
  const kefe = (y: number, ad: string, renk: string) => {
    const [x, yy] = uc(y);
    return (
      <g>
        <line x1={x} y1={yy} x2={x} y2={yy + 70} stroke={RENK.murekkep} strokeWidth={4} />
        <rect x={x - 130} y={yy + 70} width={260} height={70} rx={35} fill={renk} />
        <text x={x} y={yy + 116} textAnchor="middle" fill="#fff" style={{ fontWeight: 800, fontSize: 30, fontFamily: "Inter" }}>{ad}</text>
      </g>
    );
  };
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
      <polygon points={`${cx},${cy} ${cx - 50},${cy + 260} ${cx + 50},${cy + 260}`} fill={RENK.lacivert} />
      <line x1={uc(-1)[0]} y1={uc(-1)[1]} x2={uc(1)[0]} y2={uc(1)[1]} stroke={RENK.lacivert} strokeWidth={10} strokeLinecap="round" />
      {kefe(-1, "REMOVAL", RENK.mercan)}
      {kefe(1, "BUILDING", RENK.yesil)}
      <circle cx={cx} cy={cy} r={14} fill={RENK.altin} />
    </svg>
  );
};

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  // önce dengede; "removal" ile sol kefe aşağı iner
  const egim = -11 * eout(ilerle(t, K(1, "removal"), 1.4));
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1800])}>
        <Etiket t={t} bas={K(0, "Old bone")} bitis={K(1, "With age") - 0.2} capa={[420, 640]} konum={[700, 880]} metin="OLD BONE OUT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "new bone")} bitis={K(1, "With age") - 0.2} capa={[900, 400]} konum={[1230, 520]} metin="NEW BONE IN" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "constantly")} metin="ALWAYS" x={1860} y={200} boyut={104} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(0, "constantly") + 0.2} metin="REBUILDING" x={1860} y={320} boyut={104} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={K(1, "menopause")} metin="AFTER MENOPAUSE" x={1530} y={460} boyut={40} renk={RENK.altin} hiza="orta" />
      <Terazi a={eout(ilerle(t, K(1, "With age"), 0.5))} egim={egim} />
    </>
  );
};

export default S06;
