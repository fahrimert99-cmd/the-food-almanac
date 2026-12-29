// Sahne 16 — üç grup: yeme penceresi ve iki kalori kısıtlaması.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.15;
  const yollar = [{ ifade: "in person", metin: "IN PERSON SUPPORT" }, { ifade: "remotely", metin: "REMOTE SUPPORT" }];
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1790])}>
        {/* kadrandaki bozuk "2" ve "10" rakamları yeniden yazılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={873} cy={398} r={33} fill="#F4F4EB" />
          <text x={866} y={416} textAnchor="middle" style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 54, fill: "#1d1b19" }}>2</text>
          <ellipse cx={511} cy={401} rx={24} ry={27} fill="#F3F3EA" />
          <text x={511} y={419} textAnchor="middle" style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 46, fill: "#1d1b19" }}>10</text>
        </svg>
        <Etiket t={t} bas={K(0, "eating window")} bitis={son} capa={[385, 420]} konum={[220, 250]} metin="GROUP 1" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "cut calories")} capa={[1520, 640]} konum={[1660, 920]} metin="GROUPS 2 & 3" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "eight hours")} bitis={son} vurgu="≈ 8 HOURS" not="eating window" x={1450} y={130} genislik={520} boyut={100} renk={RENK.yesil} />
      <Not t={t} bas={K(0, "no calorie")} bitis={son} metin="No calorie target" x={1450} y={385} hiza="orta" genislik={600} boyut={42} agirlik={800} />
      <Baslik t={t} bas={K(1, "cut calories")} metin="CUT CALORIES" x={1450} y={170} boyut={108} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "ordinary way")} metin="the ordinary way" x={1450} y={240} hiza="orta" genislik={600} boyut={36} />
      {yollar.map((y, i) => {
        const [sc, al] = pop(t, K(1, y.ifade), 0.5);
        return (
          <div key={y.metin} style={{ position: "absolute", left: 1450, top: 320 + i * 90, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
            <Hap metin={y.metin} renk={RENK.altin} boyut={32} />
          </div>
        );
      })}
    </>
  );
};

export default S16;
