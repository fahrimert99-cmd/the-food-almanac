// Sahne 56 — kolay yollar.
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 40, 1780])} />
      <BaslikBlok t={t} bas={K(0, "easy")} satirlar={["EASY WAYS"]} x={1240} y={240} boyut={120} renkler={[RENK.koyuYesil]} />
      <Liste t={t} x={1250} y={350} aralik={104} boyut={40} isaret="onay" genislik={620} ogeler={[
        { bas: K(1, "oatmeal"), metin: "Into oatmeal" },
        { bas: K(1, "plain yogurt"), metin: "Over plain yogurt" },
        { bas: K(1, "thaw"), metin: "Thawed for dessert" },
      ]} />
      <VurguRozet t={t} bas={K(2, "Choose")} vurgu="YOUR PICK" not="what you will actually keep eating" x={1530} y={700}
        genislik={580} boyut={80} />
    </>
  );
};

export default S56;
