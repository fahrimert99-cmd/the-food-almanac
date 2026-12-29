// Sahne 44.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, AltSis, Baslik, Ikon, Not } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tStop = K(1, "Never stop");
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={K(2, "pharmacist")} capa={[520, 540]} konum={[320, 420]} metin="ASK A PHARMACIST" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "pain reliever")} capa={[1070, 520]} konum={[1340, 440]} metin="WHICH PAIN RELIEVER?" renk={RENK.altin} />
      </Kamera>
      <AltSis a={0.6} />
      <Baslik t={t} bas={K(0, "exception")} metin="THE EXCEPTION" x={1850} y={170} boyut={88} renk={RENK.lacivert} hiza="sag" />
      <Not t={t} bas={K(0, "aspirin")} metin="Prescribed aspirin, after heart disease or stroke" x={1850} y={234} boyut={29} hiza="sag" genislik={820} />
      <Ikon t={t} bas={tStop} ad="uyari" x={1170} y={336} boyut={76} zemin={RENK.mercan} />
      <Baslik t={t} bas={tStop + 0.1} metin="DON'T STOP ON YOUR OWN" x={1850} y={336} boyut={52} renk={RENK.mercan} hiza="sag" />
    </>
  );
};

export default S44;
