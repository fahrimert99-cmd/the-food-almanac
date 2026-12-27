// Sahne 45 — önce sor: yemeği kaydırma, atıştırmayı bırakma
import React from "react";
import { Baslik, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [0, 0, 1920])} />
      <Baslik t={t} bas={0.2} metin={s.meta.baslik!.satirlar[0]} x={1090} y={210} boyut={150} renk={RENK.koyuYesil} />
      <Liste t={t} x={1095} y={350} aralik={110} boyut={42} isaret="carpi" genislik={780} ogeler={[
        { bas: K(0, "move your dinner"), metin: "Don't move dinner", renk: RENK.mercan },
        { bas: K(0, "drop your snack"), metin: "Don't drop your snack", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1095} y={570} boyut={42} isaret="onay" genislik={780} ogeler={[
        { bas: K(0, "talking with"), metin: "Talk to doctor or pharmacist", renk: RENK.yesil },
      ]} />
      <VurguRozet t={t} bas={K(1, "timed around")} vurgu="TIMED" not="doses may be timed around your food" x={1420} y={700} genislik={620} boyut={90} />
    </>
  );
};

export default S45;
