// Sahne 16 — daha büyük düşüş görülen koşullar: doz, süre, yüksek tansiyon. Kural değil, ipucu.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        {/* tartı kadranındaki bozuk yazı örtülür, sade ibre çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={638} cy={848} r={111} fill="#F6F4EC" />
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i * Math.PI) / 18, r = i % 3 ? 100 : 90;
            return <line key={i} x1={638 + r * Math.cos(a)} y1={848 + r * Math.sin(a)} x2={638 + 108 * Math.cos(a)}
              y2={848 + 108 * Math.sin(a)} stroke="#34302c" strokeWidth={2.5} />;
          })}
          <line x1={668} y1={848} x2={545} y2={830} stroke="#24211f" strokeWidth={8} strokeLinecap="round" />
          <circle cx={638} cy={848} r={17} fill="#9b978f" stroke="#24211f" strokeWidth={4} />
        </svg>
        <Etiket t={t} bas={K(0, "30 grams")} capa={[560, 480]} konum={[310, 230]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "bigger drops")} metin="DOSE AND TIME" x={1430} y={180} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "bigger drops") + 0.2} metin="MATTERED" x={1430} y={302} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "drops with")} metin="BIGGER DROPS SEEN WITH" x={1070} y={400} boyut={28} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1070} y={465} aralik={100} boyut={36} isaret="onay" ogeler={[
        { bas: K(0, "30 grams"), metin: "30+ grams a day" },
        { bas: K(0, "longer than"), metin: "Longer than 20 weeks" },
        { bas: K(0, "already had"), metin: "Already high blood pressure" },
      ]} />
      <AdimAkisi t={t} x={1290} y={875} boyut={40} numarali={false} adimlar={[{ bas: K(1, "clues"), metin: "CLUES", renk: RENK.yesil }]} />
      <AdimAkisi t={t} x={1590} y={875} boyut={40} numarali={false} adimlar={[{ bas: K(1, "rather than"), metin: "NOT RULES", renk: RENK.mercan }]} />
      <Not t={t} bas={c[1].bas} metin="Patterns across different studies" x={1430} y={755} boyut={32} hiza="orta" genislik={760} />
    </>
  );
};

export default S16;
