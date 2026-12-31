// Sahne 17 — terazi: 100 gramda giden miligramlar. Kadrandaki bozuk rakamlar temiz kadranla örtülür.
import React from "react";
import { Baslik, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={958} cy={718} rx={184} ry={118} fill="#F1EEE2" />
    {Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2, r = i % 4 ? 0.9 : 0.83;
      return <line key={i} x1={958 + Math.cos(a) * 172 * r} y1={718 + Math.sin(a) * 110 * r} x2={958 + Math.cos(a) * 172}
        y2={718 + Math.sin(a) * 110} stroke="#3A342C" strokeWidth={i % 4 ? 2 : 3.5} />;
    })}
    <path d="M950 726 L868 624 L966 716 Z" fill="#2E2A26" />
    <path d="M950 716 L1048 624 L966 726 Z" fill="#2E2A26" />
    <circle cx={958} cy={723} r={17} fill="#8A6B30" stroke="#2E2A26" strokeWidth={5} />
  </svg>
);

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 25, 1800])}>
        <Kadran />
      </Kamera>
      <Baslik t={t} bas={K(0, "100 grams")} metin="PER 100 G" renk={RENK.lacivert} x={350} y={620} boyut={92} hiza="orta" />
      <Not t={t} bas={K(0, "three and a half")} metin="about 3½ ounces" x={350} y={680} hiza="orta" genislik={440} />
      <Baslik t={t} bas={K(0, "that was")} metin="SODIUM" x={1580} y={600} boyut={78} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "that was") + 0.15} metin="REMOVED" x={1580} y={690} boyut={78} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "42")} vurgu="42 MG" not="corn" x={600} y={46} genislik={310} boyut={84} />
      <VurguRozet t={t} bas={K(0, "30")} vurgu="30 MG" not="peas" x={960} y={46} genislik={310} boyut={84} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "21")} vurgu="21 MG" not="green beans" x={1320} y={46} genislik={310} boyut={84} renk={RENK.yesil} />
    </>
  );
};

export default S17;
