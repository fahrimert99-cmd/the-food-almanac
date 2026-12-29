// Sahne 40 — nazikçe başla: sandalyeden kalkma, duvar şınavı, hafif bant; fizyoterapist.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1810])}>
        <Etiket t={t} bas={K(0, "sturdy chair")} capa={[1100, 560]} renk={RENK.altin} konum={[1500, 800]} metin="STURDY CHAIR" />
        <Etiket t={t} bas={K(0, "light bands")} capa={[690, 540]} renk={RENK.altin} konum={[380, 740]} metin="LIGHT BAND" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "start gently")} satirlar={["START", "GENTLY"]} x={70} y={230} boyut={120} />
      <Liste t={t} x={1340} y={220} aralik={110} boyut={38} genislik={540} isaret="onay" ogeler={[
        { bas: K(0, "standing up"), metin: "Chair stands" },
        { bas: K(0, "wall push ups"), metin: "Wall push-ups" },
        { bas: K(0, "light bands"), metin: "Light bands" },
      ]} />
      <Not t={t} bas={K(1, "physical therapist")} metin="A physical therapist can help you stay safe" x={1340} y={580} genislik={500}
        boyut={36} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S40;
