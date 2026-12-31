// Sahne 47 — tansiyon ilacı: doktor/eczacıya haber ver (metin sağdaki boş alanda).
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, Panel, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1840])}>
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[180, 660]} konum={[260, 430]} metin="BP CUFF" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "chia")} capa={[895, 600]} konum={[900, 330]} metin="CHIA" renk={RENK.yesil} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={960} />
      <BaslikBlok t={t} bas={K(0, "blood pressure")} satirlar={["ON BP", "MEDICINE?"]} x={1260} y={260} boyut={110} />
      <Not t={t} bas={K(0, "tell your doctor")} metin="Tell your:" x={1264} y={480} boyut={36} />
      <Liste t={t} x={1264} y={548} boyut={40} isaret="onay" genislik={600} ogeler={[
        { bas: K(0, "doctor"), metin: "Doctor, or" },
        { bas: K(0, "pharmacist"), metin: "Pharmacist" },
      ]} />
      <Not t={t} bas={K(1, "extra drop")} metin="An extra drop is possible" x={1264} y={760} boyut={38} renk={RENK.mercan} agirlik={800} genislik={600} />
      <Not t={t} bas={K(1, "daily serving")} metin="especially with a daily serving" x={1264} y={818} boyut={30} genislik={600} />
    </>
  );
};

export default S47;
