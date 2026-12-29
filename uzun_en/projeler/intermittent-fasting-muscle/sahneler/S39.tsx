// Sahne 39 — denemeler oruçla değil; söz veremeyiz ama eklemek mantıklı.
import React from "react";
import { Etiket, Kamera, BaslikBlok, Not, RENK, SP, kameraYolu, kelimeZamani, Ikon } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "So we can't");
  const tEk = K(1, "most sensible");
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [50, 28, 1820], [0, 0, 1920])}>
        {/* kadranda 9 yerine "I" çizilmiş */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={762} cy={337} rx={28} ry={18} fill="#F1EEDD" />
          <text x={763} y={353} textAnchor="middle" style={{ fontFamily: "serif", fontWeight: 700, fontSize: 46, fill: "#1d1b1a" }}>9</text>
        </svg>
        <Etiket t={t} bas={K(1, "fasting schedule")} capa={[700, 230]} renk={RENK.altin} konum={[350, 200]} metin="FASTING SCHEDULE?" />
        <Etiket t={t} bas={tEk} capa={[560, 1070 - 270]} renk={RENK.altin} konum={[260, 700]} metin="STRENGTH WORK" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "ordinary calorie cutting")} satirlar={["ORDINARY", "CALORIE CUTTING"]} x={60} y={420} boyut={74} bitis={t2 - 0.2} />
      <Not t={t} bas={K(0, "not fasting")} metin="not fasting" x={60} y={560} boyut={40} renk={RENK.mercan} agirlik={800} bitis={t2 - 0.2} />
      <Not t={t} bas={K(1, "promise the same result")} metin="Same result not guaranteed" x={60} y={440} boyut={36} agirlik={800} bitis={tEk - 0.2} />
      <Ikon t={t} bas={tEk} ad="onay" x={130} y={480} />
      <Not t={t} bas={tEk + 0.15} metin="Sensible to add" x={200} y={454} boyut={40} agirlik={800} />
    </>
  );
};

export default S39;
