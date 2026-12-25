// Sahne 46 — fazlasının belirtileri; gece düşme riski; kaynaklar; kalp ritmi.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Kalp çizgisi: düzensiz aralıklı atımlar
const RITIM = "M0 80 H70 l15 -55 l18 95 l15 -40 H260 l12 -40 l16 70 l12 -30 H340 l18 -70 l20 115 l16 -45 H560 l14 -50 l18 85 l12 -35 H760";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(1, "For") - 0.1, b2 = K(2, "Serious") - 0.1, b3 = K(3, "Excess") - 0.1, b4 = K(4, "Extremely") - 0.1;
  const ciz = eout(ilerle(t, K(4, "irregular"), 2.2));
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1760], [20, 0, 1710])}>
        <Etiket t={t} bas={K(1, "bathroom")} bitis={b2} capa={[540, 880]} konum={[660, 690]} metin="TRIP IN THE DARK" renk={RENK.mercan} />
      </Kamera>

      <Baslik t={t} bas={K(0, "Too")} bitis={b1} metin="TOO MUCH" x={1070} y={220} boyut={130} renk={RENK.lacivert} />
      <Liste t={t} x={1076} y={360} aralik={110} boyut={50} isaret="nokta" ogeler={[
        { bas: K(0, "diarrhea"), metin: "Diarrhea", renk: RENK.mercan, bitis: b1 },
        { bas: K(0, "nausea"), metin: "Nausea", renk: RENK.mercan, bitis: b1 },
        { bas: K(0, "cramping"), metin: "Cramping", renk: RENK.mercan, bitis: b1 },
      ]} />

      <Ikon t={t} bas={K(1, "older")} bitis={b2} ad="uyari" x={1430} y={320} boyut={180} zemin={RENK.altin} />
      <Baslik t={t} bas={K(1, "fall")} bitis={b2} metin="FALL RISK" x={1430} y={530} boyut={140} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "fall") + 0.2} bitis={b2} metin="for older adults" x={1430} y={630} hiza="orta" genislik={600} boyut={40} />

      <Ikon t={t} bas={K(2, "uncommon")} bitis={b3} ad="onay" x={1430} y={320} boyut={180} />
      <Baslik t={t} bas={K(2, "Serious")} bitis={b3} metin="SERIOUS EFFECTS" x={1430} y={520} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "uncommon")} bitis={b3} metin="UNCOMMON" x={1430} y={640} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(2, "kidneys")} bitis={b3} metin="when kidneys work well" x={1430} y={720} hiza="orta" genislik={640} boyut={40} />

      <Baslik t={t} bas={K(3, "Excess")} bitis={b4} metin="USUAL SOURCES" x={1070} y={260} boyut={100} renk={RENK.lacivert} />
      <Liste t={t} x={1076} y={420} aralik={150} boyut={44} isaret="sayi" ogeler={[
        { bas: K(3, "high"), metin: "High-dose supplements", renk: RENK.altin, bitis: b4 },
        { bas: K(3, "magnesium"), metin: "Magnesium laxatives", renk: RENK.altin, bitis: b4 },
      ]} />

      <Baslik t={t} bas={K(4, "Extremely")} metin="EXTREMELY HIGH" x={1430} y={230} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(4, "amounts")} metin="amounts can cause" x={1430} y={310} hiza="orta" genislik={600} boyut={38} />
      <svg width={760} height={160} style={{ position: "absolute", left: 1050, top: 420, opacity: sol(t, 1e9) * (t >= K(4, "irregular") ? 1 : 0) }}>
        <path d={RITIM} fill="none" stroke={RENK.mercan} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ciz} />
      </svg>
      <Baslik t={t} bas={K(4, "irregular")} metin="IRREGULAR HEARTBEAT" x={1430} y={660} boyut={70} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(4, "cardiac")} metin="OR CARDIAC ARREST" x={1430} y={770} boyut={70} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S46;
