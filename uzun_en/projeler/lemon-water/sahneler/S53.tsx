// Asidin bedeli (sağda), ardından dört basit alışkanlık (solda).
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])} />
      <BaslikBlok t={t} bas={K(0, "acid")} satirlar={["THE ACID", "HAS A PRICE"]} x={1860} y={250} boyut={80} hiza="sag" />
      <Liste t={t} x={1500} y={460} aralik={110} boyut={34} genislik={380} isaret="nokta" ogeler={[
        { bas: K(0, "teeth"), metin: "TEETH", renk: RENK.mercan },
        { bas: K(0, "heartburn"), metin: "SOME WITH HEARTBURN", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={60} y={190} aralik={100} boyut={32} genislik={480} isaret="onay" ogeler={[
        { bas: K(1, "light"), metin: "KEEP IT LIGHT" },
        { bas: K(1, "linger"), metin: "DON'T LINGER" },
        { bas: K(1, "rinse"), metin: "RINSE" },
        { bas: K(1, "wait"), metin: "WAIT BEFORE BRUSHING" },
      ]} />
    </>
  );
};

export default S53;
