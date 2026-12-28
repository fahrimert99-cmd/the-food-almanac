// Sahne 53 — özet 4/4: ıslat, altın rengine pişir, kilerde sakla, eti termometreyle ölç.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [50, 28, 1820])}>
        {/* termometre kadranındaki bozuk rakamların yerine temiz kadran */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1022 897) rotate(-12)">
            <ellipse rx={50} ry={37} fill="#F4F1E8" stroke="#3a3a38" strokeWidth={2} />
            {Array.from({ length: 16 }, (_, i) => {
              const a = (Math.PI * 2 * i) / 16;
              return <line key={i} x1={Math.cos(a) * 40} y1={Math.sin(a) * 29} x2={Math.cos(a) * 46} y2={Math.sin(a) * 34} stroke="#3a3a38" strokeWidth={2} />;
            })}
            <line x1={-18} y1={12} x2={30} y2={-18} stroke="#8c2f22" strokeWidth={4} strokeLinecap="round" />
            <circle r={6} fill="#222" />
          </g>
        </svg>
        <Etiket t={t} bas={K(0, "Soak")} capa={[470, 560]} konum={[470, 230]} metin="SOAK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "cook to golden")} capa={[1360, 290]} konum={[950, 170]} metin="COOK TO GOLDEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "store them")} capa={[1720, 760]} konum={[1710, 520]} metin="PANTRY" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "check meat")} capa={[1025, 895]} konum={[960, 700]} metin="CHECK MEAT" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin="TAKEAWAY 4 OF 4" />
    </>
  );
};

export default S53;
