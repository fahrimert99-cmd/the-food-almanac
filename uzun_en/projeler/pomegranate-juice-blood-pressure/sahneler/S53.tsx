// Sahne 53 — Beş: büyük adımlar önce. Liste sağdaki boş alanda.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 25, 1870])}>
        {/* sol alttaki silik sahte imza */}
        <div style={{ position: "absolute", left: -60, top: 920, width: 520, height: 200,
          background: "radial-gradient(closest-side, #FCFBF2 70%, rgba(252,251,242,0))" }} />
        <Etiket t={t} bas={K(2, "vegetables")} capa={[440, 290]} konum={[640, 160]} metin="FRUITS & VEG" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "regular activity")} capa={[1050, 520]} konum={[1070, 250]} metin="STAY ACTIVE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Five")} metin="STEP 5 OF 5" x={1420} y={150} boyut={28} font="inter" aralik={6} renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "bigger steps")} metin={b.satirlar[0]} x={1416} y={245} boyut={90} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "first")} metin={b.satirlar[1]} x={1416} y={355} boyut={90} renk={RENK.koyuYesil} />
      <Liste t={t} x={1420} y={445} aralik={80} boyut={31} genislik={460} isaret="onay" ogeler={[
        { bas: K(2, "less salt"), metin: "Less salt" },
        { bas: K(2, "more fruits"), metin: "More fruits and veg" },
        { bas: K(2, "regular activity"), metin: "Regular activity" },
        { bas: K(2, "healthy weight"), metin: "A healthy weight" },
        { bas: K(2, "good sleep"), metin: "Good sleep" },
        { bas: K(2, "less alcohol"), metin: "Less alcohol" },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(2, "Heart Association")} />}
    </>
  );
};

export default S53;
