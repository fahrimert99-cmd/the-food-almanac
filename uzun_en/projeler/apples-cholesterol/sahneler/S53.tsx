// Sahne 53 — elma doktorun ya da ilacın yerini tutmaz; kolay bir takas; kolesterol testinde konuşun.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTakas = K(1, "as a swap");
  const tTest = K(2, "Your next");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [110, 30, 1760])}>
        {/* alttaki sahte imza */}
        <div style={{ position: "absolute", left: 860, top: 995, width: 240, height: 75,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, #F6F4EC 70%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "easy")} bitis={tTest - 0.2} capa={[1150, 800]} konum={[1540, 880]} metin="AN EASY HABIT" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sol" genislik={800} />
      <BaslikBlok t={t} bas={K(0, "won't replace")} bitis={tTakas - 0.2} satirlar={["NOT A", "REPLACEMENT"]} x={60} y={260} boyut={100}
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Liste t={t} x={64} y={470} isaret="carpi" boyut={42} aralik={96} ogeler={[
        { bas: K(0, "doctor"), metin: "YOUR DOCTOR", renk: RENK.mercan, bitis: tTakas - 0.2 },
        { bas: K(0, "medicine"), metin: "YOUR MEDICINE", renk: RENK.mercan, bitis: tTakas - 0.2 },
      ]} />
      <BaslikBlok t={t} bas={tTakas} bitis={tTest - 0.2} satirlar={["A SIMPLE", "SWAP"]} x={60} y={300} boyut={116} />
      <Liste t={t} x={64} y={520} isaret="onay" boyut={32} ogeler={[
        { bas: K(1, "less nourishing"), metin: "for a less nourishing snack", bitis: tTest - 0.2 },
      ]} />
      <BaslikBlok t={t} bas={tTest} satirlar={["TALK IT", "OVER"]} x={60} y={300} boyut={124} />
      <Ikon t={t} bas={K(2, "talk")} ad="soru" x={450} y={440} boyut={104} zemin={RENK.altin} />
      <Liste t={t} x={64} y={580} isaret="nokta" boyut={32} ogeler={[
        { bas: K(2, "cholesterol test"), metin: "at your next cholesterol test", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S53;
