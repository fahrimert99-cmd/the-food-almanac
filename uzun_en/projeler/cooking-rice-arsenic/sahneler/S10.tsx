// Sahne 10 — pirinçte topraktan taneye geçiş buğday/arpadan ~10 kat; su altındaki tarlalar.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tDiger = K(1, "other grains"), tHava = K(1, "more air"), tSu = K(2, "Flooded");
  const gec = tDiger - 0.3;
  const a1 = eout(ilerle(t, tDiger, 0.5)) * sol(t, tSu - 0.3);
  const a2 = eout(ilerle(t, tSu, 0.5));
  const [sk, ak] = pop(t, tHava, 0.5);
  const su = eout(ilerle(t, tSu + 0.3, 1.2));
  const kart = (x: number, a: number, baslik: string, alt: string, sulu: boolean) => (
    <g opacity={a}>
      <rect x={1150} y={250} width={660} height={580} rx={28} fill="#FCF8EC" stroke={RENK.murekkep} strokeWidth={4} />
      <text x={x} y={325} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 3, fill: RENK.lacivert }}>{baslik}</text>
      <rect x={1190} y={590} width={580} height={160} fill={sulu ? "#8A6E55" : "#C4A57C"} />
      {sulu && <rect x={1190} y={590 - 90 * su} width={580} height={90 * su} fill="#8FB8CC" opacity={0.75} />}
      {[1290, 1390, 1480, 1570, 1670].map((px) => (
        <path key={px} d={`M ${px} 590 q -6 -80 -34 -140 M ${px} 590 q 2 -100 0 -175 M ${px} 590 q 8 -80 36 -130`}
          fill="none" stroke={RENK.yesil} strokeWidth={7} strokeLinecap="round" />
      ))}
      <text x={x} y={800} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, fill: RENK.koyuYesil }}>{alt}</text>
      <text x={1780} y={870} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
    </g>
  );
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1800])}>
        <Etiket t={t} bas={K(0, "rice")} capa={[500, 330]} konum={[190, 230]} metin="RICE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "wheat")} capa={[470, 860]} konum={[170, 700]} bitis={tSu} metin="WHEAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "barley")} capa={[880, 820]} konum={[1080, 720]} bitis={gec} metin="BARLEY" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1480} y={250} boyut={110} hiza="orta" bitis={gec} />
      <VurguRozet t={t} bas={K(0, "ten times")} bitis={gec} vurgu={b.vurgu!} not={b.not} x={1480} y={500} genislik={460} boyut={150} renk={RENK.mercan} />
      {a1 > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {kart(1480, a1, "WHEAT & BARLEY", "DRIER SOIL, MORE AIR", false)}
          <g opacity={ak * a1} transform={`translate(1480 670) scale(${sk}) translate(-1480 -670)`}>
            {[1260, 1350, 1440, 1540, 1630, 1710].map((px, i) => (
              <circle key={px} cx={px} cy={650 + (i % 2) * 50 - ((t * 8 + i * 5) % 16)} r={15} fill="#FBF8F1" stroke={RENK.murekkep} strokeWidth={3} />
            ))}
          </g>
        </svg>
      )}
      {a2 > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {kart(1480, a2, "RICE", "FLOODED PADDIES", true)}
        </svg>
      )}
    </>
  );
};

export default S10;
