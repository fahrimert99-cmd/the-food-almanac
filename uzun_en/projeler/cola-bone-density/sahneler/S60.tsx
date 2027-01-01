// Sahne 60 — ara sıra kola belirleyici değil; her gün içiyorsan bir kısmını kalsiyumlu içecekle değiştir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "If you") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/60" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "cola")} capa={[880, 420]} konum={[940, 190]} metin="COLA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "calcium-rich")} capa={[420, 420]} konum={[420, 110]} metin="CALCIUM-RICH DRINK" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "occasional")} bitis={gecis} satirlar={["OCCASIONAL", "COLA"]} x={1180} y={390} boyut={110} />
      <Not t={t} bas={K(0, "unlikely")} bitis={gecis} metin="unlikely to be the deciding factor" x={1180} y={610} boyut={40} genislik={600} />
      <Not t={t} bas={K(1, "every day")} metin="If you drink it every day:" x={1180} y={270} boyut={38} genislik={660} />
      <BaslikBlok t={t} bas={K(1, "swapping")} satirlar={["SWAP SOME"]} x={1180} y={410} boyut={124} />
      <Liste t={t} x={1180} y={560} boyut={44} isaret="onay" genislik={600} ogeler={[
        { bas: K(1, "sensible"), metin: "Sensible" },
        { bas: K(1, "low-cost"), metin: "Low-cost" },
      ]} />
    </>
  );
};

export default S60;
