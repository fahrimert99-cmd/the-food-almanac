import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1830])} />
      <BaslikBlok t={t} bas={K(0, "most likely")} bitis={son} satirlar={["MOST LIKELY", "OKAY"]} x={1350} y={240} boyut={90} />
      <Not t={t} bas={K(0, "okay")} bitis={son} metin="a dietitian, quoted by Cleveland Clinic" x={1356} y={400} genislik={500} boyut={30} />
      <Liste t={t} x={1340} y={150} aralik={112} boyut={34} genislik={540} ogeler={[
        { bas: K(1, "Stop eating"), metin: "Stop eating it", renk: RENK.mercan },
        { bas: K(1, "note"), metin: "Note what it was", renk: RENK.altin },
        { bas: K(1, "pay attention"), metin: "Watch how you feel today", renk: RENK.yesil },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S47;
