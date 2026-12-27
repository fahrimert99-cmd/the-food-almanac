// Sahne 24 — sınırlar: tek öğün, sağlıklı gönüllüler; tedavi değil; yine de keyifli.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(2, "It") - 0.25, b2 = K(3, "Still") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1810])}>
        {/* ölçüm cihazının yanındaki sahte yazıyı kapatan yama */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={1587} cy={649} rx={9} ry={30} transform="rotate(27 1587 649)" fill="#d4d3cd" />
        </svg>
        <Etiket t={t} bas={K(3, "lemon water")} capa={[1090, 330]} konum={[760, 280]} metin="LEMON WATER" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(3, "starchy meal")} capa={[560, 660]} konum={[270, 440]} metin="STARCHY MEAL" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={0.1} bitis={b2} metin="KEEP IT IN PROPORTION" x={70} y={170} boyut={76} renk={RENK.koyuYesil} />
      <Liste t={t} x={76} y={260} boyut={34} aralik={74} isaret="nokta" genislik={720} ogeler={[
        { bas: K(1, "single meal"), metin: "ONE SINGLE MEAL", renk: RENK.altin, bitis: b1 },
        { bas: K(1, "healthy volunteers"), metin: "HEALTHY VOLUNTEERS", renk: RENK.altin, bitis: b1 },
        { bas: K(1, "not on waking"), metin: "WITH BREAD, NOT ON WAKING", renk: RENK.altin, bitis: b1 },
      ]} />
      <Liste t={t} x={76} y={260} boyut={34} aralik={74} isaret="carpi" genislik={720} ogeler={[
        { bas: K(2, "not a diabetes"), metin: "NOT A DIABETES TREATMENT", renk: RENK.mercan, bitis: b2 },
        { bas: K(2, "replace"), metin: "DOESN’T REPLACE MEDICINE", renk: RENK.mercan, bitis: b2 },
      ]} />
      <Baslik t={t} bas={K(3, "easy thing")} metin="EASY TO ENJOY" x={70} y={170} boyut={96} renk={RENK.koyuYesil} />
    </>
  );
};

export default S24;
