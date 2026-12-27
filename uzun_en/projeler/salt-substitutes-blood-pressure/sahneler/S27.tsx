// Sahne 27 — potasyum: böbrek sodyumu atar, damar duvarı gevşer.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPot = K(0, "more potassium"), tBob = K(1, "kidneys"), tIdrar = K(1, "pass sodium"), tDamar = K(1, "walls");
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [50, 28, 1830], [20, 40, 1730])}>
        <Etiket t={t} bas={tPot} capa={[930, 340]} konum={[1180, 180]} metin="MORE POTASSIUM" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tBob} capa={[280, 420]} konum={[300, 180]} metin="KIDNEYS" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={tBob} satirlar={s.meta.baslik!.satirlar} x={1840} y={350} boyut={104} hiza="sag" />
      <Liste t={t} x={1240} y={580} aralik={130} boyut={36} isaret="onay" genislik={720} ogeler={[
        { bas: tIdrar, metin: "SODIUM OUT IN URINE" },
        { bas: tDamar, metin: "VESSEL WALLS RELAX" },
      ]} />
    </>
  );
};

export default S27;
