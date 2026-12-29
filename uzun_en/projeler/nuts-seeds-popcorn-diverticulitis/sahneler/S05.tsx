// Sahne 5 — divertiküloz: küçük keseler, sigmoid kolon.
// Görsel aynalanır: keseler kişinin sol tarafında (izleyiciye göre sağ altta) görünsün.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, Pencere, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const pencere: Pencere = kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1780]);
  const [px, py, pw] = pencere;
  const olcek = 1920 / pw;
  // görsel koordinatı -> aynalanmış ekran koordinatı
  const ekran = (x: number, y: number): [number, number] => [1920 - (x - px) * olcek, (y - py) * olcek];
  const kese = ekran(505, 755);
  const tSol = K(1, "lower left");
  const pH = eout(ilerle(t, tSol, 0.6));
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: "scaleX(-1)" }}>
        <Kamera gorsel="tam/05" pencere={pencere}>
          {/* görselin iki yarısı arasındaki kâğıt tonu farkı eşitlenir */}
          <div style={{ position: "absolute", left: 1151, top: 0, width: 769, height: 1080, background: "rgb(251,248,244)", mixBlendMode: "multiply" }} />
          {/* soldaki serbest ince yay kâğıt rengiyle örtülür */}
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M 52 590 Q 70 750 130 815 Q 200 895 305 924" fill="none" stroke="rgb(247,242,228)" strokeWidth={28} strokeLinecap="round" style={{ filter: "blur(5px)" }} />
          </svg>
        </Kamera>
      </div>
      {pH > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={kese[0]} cy={kese[1]} r={140 * olcek} fill="none" stroke={RENK.mercan} strokeWidth={6} strokeDasharray="18 12" opacity={pH} />
        </svg>
      )}
      <BaslikBlok t={t} bas={K(0, "small pouches")} satirlar={s.meta.baslik!.satirlar} x={80} y={260} boyut={130} />
      <Not t={t} bas={K(0, "pushed outward")} metin="Pushed outward from the colon wall" x={86} y={500} genislik={640} boyut={40} agirlik={800} />
      <Etiket t={t} bas={K(0, "weak spots")} bitis={tSol - 0.1} capa={[kese[0] - 50, kese[1]]} konum={[560, 700]} metin="WEAK SPOTS" renk={RENK.altin} />
      <Etiket t={t} bas={tSol} capa={[kese[0] - 140, kese[1]]} konum={[560, 700]} metin="LOWER LEFT SIDE" renk={RENK.mercan} />
      <Etiket t={t} bas={K(1, "sigmoid colon")} capa={[kese[0] + 70, kese[1] + 40]} konum={[1710, 920]} metin="SIGMOID COLON" renk={RENK.mercan} />
      <Not t={t} bas={tSol} metin="Your left, seen from the front" x={560} y={750} hiza="orta" genislik={600} boyut={28} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S05;
