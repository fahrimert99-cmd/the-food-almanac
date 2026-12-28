// Sahne 46 — soyulmuş kivi; şişkinlik, ağrı, gaz için kivi tercih edilebilir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pencereAra, einout } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(2, "The guideline") - 0.3;
  // panel gelirken kamera sağa kayar, kivi solda kalır
  const ilk = kameraYolu(t, s.sure, [40, 0, 1860], [80, 20, 1800]);
  const pencere = pencereAra(ilk, [230, 40, 1690], einout(ilerle(t, gec, 1.4)));
  return (
    <>
      <Kamera gorsel="tam/46" pencere={pencere}>
        <Etiket t={t} bas={K(0, "peeled")} bitis={K(1, "The skin") - 0.1} capa={[960, 560]} konum={[1420, 760]} metin="PEELED FRUIT" renk={RENK.yesil} boyut={36} />
        <Etiket t={t} bas={K(1, "The skin")} bitis={gec} capa={[640, 330]} konum={[330, 190]} metin="SKIN: MORE FIBER" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "side effects")} bitis={gec} capa={[620, 520]} konum={[320, 440]} metin="MAY ADD SIDE EFFECTS" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(1, "peeled is")} bitis={gec} capa={[980, 570]} konum={[1420, 760]} metin="PEELED: SENSIBLE START" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Panel a={eout(ilerle(t, gec, 0.6))} genislik={980} />
      <BaslikBlok t={t} bas={K(2, "kiwi may")} satirlar={["KIWI MAY BE", "PREFERRED"]} x={1470} y={230} boyut={100} hiza="orta" />
      <Not t={t} bas={K(2, "to psyllium")} metin="to psyllium, if troubled by:" x={1470} y={440} hiza="orta" genislik={700} boyut={36} />
      <Liste t={t} isaret="nokta" x={1300} y={540} aralik={104} boyut={46} genislik={500} ogeler={[
        { bas: K(2, "bloating"), metin: "BLOATING" },
        { bas: K(2, "pain"), metin: "PAIN" },
        { bas: K(2, "gas"), metin: "GAS" },
      ]} />
    </>
  );
};

export default S46;
