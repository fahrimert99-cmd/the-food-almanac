import React from "react";
import { Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Günlük temeller etiketleri, sonra "ek, yerine değil"
const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = K(1, "Think");
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(0, "moving your body")} bitis={b} capa={[320, 600]} konum={[330, 230]} metin="MOVE YOUR BODY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "seeing other people")} bitis={b} capa={[1110, 330]} konum={[1240, 140]} metin="SEE PEOPLE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "regular checkups")} bitis={b} capa={[820, 830]} konum={[720, 930]} metin="REGULAR CHECKUPS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "mushrooms")} capa={[1600, 520]} konum={[1610, 250]} metin="A TASTY ADDITION" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(1, "not a replacement") - 0.3, 0.5))} taraf="sol" genislik={900} />
      <Liste t={t} x={70} y={360} aralik={130} boyut={40} isaret="carpi" ogeler={[
        { bas: K(1, "not a replacement"), metin: "NOT A REPLACEMENT", renk: RENK.mercan },
        { bas: K(1, "for any medicine"), metin: "NOT FOR MEDICINE", renk: RENK.mercan },
      ]} />
    </>
  );
};
export default S58;
