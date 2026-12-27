// Sahne 58 — dikkat edilecekler, sonra kapanış cümlesi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.3;
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "calories")} bitis={cik} capa={[680, 620]} konum={[320, 870]} metin="MIND THE CALORIES" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={70} y={150} aralik={92} boyut={36} isaret="nokta" genislik={640} ogeler={[
        { bas: K(0, "kidney disease"), metin: "KIDNEY DISEASE?", renk: RENK.mercan, bitis: cik },
        { bas: K(0, "medicines"), metin: "POTASSIUM-RAISING MEDS?", renk: RENK.mercan, bitis: cik },
      ]} />
      <VurguRozet t={t} bas={K(0, "check first")} bitis={cik} vurgu="CHECK FIRST" x={1625} y={220} genislik={470} boyut={80} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "good choice")} satirlar={["GOOD CHOICE,"]} x={80} y={200} boyut={100} />
      <BaslikBlok t={t} bas={K(1, "not a remedy")} satirlar={["NOT A REMEDY."]} x={80} y={318} boyut={100} renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S58;
