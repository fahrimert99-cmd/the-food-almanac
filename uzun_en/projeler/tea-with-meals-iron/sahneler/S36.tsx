// Sahne 36 — olası nedenler listesi, ardından "ilacı bırakma, doktoruna söyle".
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit = K(1, "Don't") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "what you take")} capa={[1500, 800]} konum={[1200, 965 - 90]} renk={RENK.koyuYesil} metin="WHAT YOU TAKE" />
      </Kamera>
      <Baslik t={t} bas={K(0, "Possible causes")} bitis={bit} metin="POSSIBLE CAUSES" x={80} y={150} boyut={76} renk={RENK.lacivert} />
      <Liste t={t} x={80} y={220} aralik={72} boyut={32} isaret="nokta" genislik={460} ogeler={[
        { bas: K(0, "ulcers"), metin: "Ulcers", renk: RENK.mercan, bitis: bit },
        { bas: K(0, "cancers"), metin: "Digestive cancers", renk: RENK.mercan, bitis: bit },
      ]} />
      <Liste t={t} x={580} y={220} aralik={72} boyut={32} isaret="nokta" genislik={520} ogeler={[
        { bas: K(0, "aspirin"), metin: "Aspirin, ibuprofen", renk: RENK.altin, bitis: bit },
        { bas: K(0, "blood thinners"), metin: "Blood thinners", renk: RENK.altin, bitis: bit },
      ]} />
      <Ikon t={t} bas={K(1, "Don't stop")} ad="carpi" x={130} y={175} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(1, "Don't stop")} metin="DON'T STOP IT" x={200} y={175} boyut={76} renk={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "do tell")} ad="onay" x={130} y={295} />
      <Baslik t={t} bas={K(1, "do tell")} metin="TELL YOUR DOCTOR" x={200} y={295} boyut={76} renk={RENK.koyuYesil} />
    </>
  );
};

export default S36;
