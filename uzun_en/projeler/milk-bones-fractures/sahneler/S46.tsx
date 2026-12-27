// Sahne 46 — gerçek süt alerjisi farklı: bu ipuçları sana göre değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [100, 56, 1820], [40, 22, 1870])}>
        <Etiket t={t} bas={K(0, "milk allergy")} capa={[1500, 380]} konum={[1100, 470]} metin="MILK ALLERGY" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "different thing")} satirlar={["A DIFFERENT", "THING"]} x={90} y={210} boyut={110} renkler={[RENK.lacivert, RENK.mercan]} />
      <Ikon t={t} bas={K(1, "not for you")} ad="carpi" x={1490} y={640} zemin={RENK.mercan} boyut={130} />
      <Liste t={t} x={90} y={450} aralik={92} boyut={36} isaret="carpi" ogeler={[
        { bas: K(1, "lactose tips"), metin: "LACTOSE TIPS: NOT FOR YOU", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={90} y={542} boyut={36} isaret="onay" ogeler={[
        { bas: K(1, "follow"), metin: "FOLLOW YOUR DOCTOR'S ADVICE", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S46;
