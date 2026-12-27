// Sahne 3: neye gerçekten yarıyor, dişler nasıl korunur.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYar = K(0, "what it truly"), tDis = K(0, "protect your teeth");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [60, 30, 1820], [110, 60, 1720])}>
        <Etiket t={t} bas={tDis} capa={[1150, 790]} konum={[1430, 610]} metin="PROTECT YOUR TEETH" renk={RENK.yesil} />
      </Kamera>
      <Ikon t={t} bas={tYar} ad="onay" x={130} y={320} boyut={110} />
      <BaslikBlok t={t} bas={tYar + 0.1} satirlar={["WHAT IT", "TRULY HELPS"]} x={70} y={460} boyut={92} />
    </>
  );
};

export default S03;
