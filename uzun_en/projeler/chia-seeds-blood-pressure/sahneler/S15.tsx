// Sahne 15 — üst tansiyon yaklaşık 6 puan düşük; grup çok küçük.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Kadrandaki uydurma rakamları örten temiz kadran (rakamsız)
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(827 583) rotate(8)">
      <ellipse rx={184} ry={218} fill="#f7f6f1" stroke="#55555a" strokeWidth={3} />
      {Array.from({ length: 49 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 48, k = i % 6 === 0 ? 0.82 : 0.9;
        return <line key={i} x1={Math.cos(a) * 172 * k} y1={Math.sin(a) * 206 * k} x2={Math.cos(a) * 172} y2={Math.sin(a) * 206}
          stroke="#2a2826" strokeWidth={i % 6 === 0 ? 5 : 2.5} />;
      })}
    </g>
    <line x1={700} y1={722} x2={896} y2={508} stroke="#2a2826" strokeWidth={7} strokeLinecap="round" />
    <circle cx={827} cy={583} r={24} fill="#b9b8b4" stroke="#2a2826" strokeWidth={4} />
  </svg>
);

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Kadran />
        <Etiket t={t} bas={K(0, "chia")} capa={[1400, 480]} konum={[1640, 260]} renk={RENK.koyuYesil} metin="CHIA" />
        <Etiket t={t} bas={K(0, "systolic")} capa={[827, 420]} konum={[330, 250]} renk={RENK.koyuYesil} metin="TOP NUMBER (SYSTOLIC)" />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "six")} vurgu="≈ 6" not="points lower than on bran" x={250} y={420} genislik={400} boyut={130} />
      <BaslikBlok t={t} bas={K(1, "small")} satirlar={["VERY SMALL GROUP"]} x={1420} y={145} boyut={82} hiza="orta" renkler={[RENK.mercan]} />
    </>
  );
};

export default S15;
