// Sahne 10 — potasyum: kalp ve kaslar; azalınca görülen belirtiler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAz = K(1, "runs low");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "heart")} capa={[1215, 440]} konum={[1540, 250]} metin="HEART" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "other muscles")} bitis={c[1].bas - 0.1} metin="+ OTHER MUSCLES" x={74} y={660} boyut={34} agirlik={800} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(0, "Potassium")} satirlar={["POTASSIUM"]} x={70} y={480} boyut={88} bitis={c[1].bas - 0.1} renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "mineral")} bitis={c[1].bas - 0.1} metin="helps muscles fire properly" x={74} y={550} genislik={400} boyut={36} />
      <BaslikBlok t={t} bas={tAz} satirlar={["WHEN IT", "RUNS LOW"]} x={60} y={260} boyut={84} renkler={[RENK.lacivert, RENK.mercan]} />
      <Liste t={t} x={60} y={470} aralik={100} boyut={36} isaret="nokta" genislik={430} ogeler={[
        { bas: K(1, "weakness"), metin: "Weakness", renk: RENK.altin },
        { bas: K(1, "tiredness"), metin: "Tiredness", renk: RENK.altin },
        { bas: K(1, "heartbeat that skips"), metin: "Skipping, racing heartbeat", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S10;
