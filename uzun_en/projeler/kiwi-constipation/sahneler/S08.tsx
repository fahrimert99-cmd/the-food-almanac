// Sahne 8 — reçete, doktora danış, ilacı kesme, uzayan değişiklik.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15, b2 = c[2].bas - 0.15;
  const [sd, ad] = pop(t, K(2, "change that lasts"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "doctor")} bitis={b2} capa={[640, 560]} konum={[250, 440]} metin="DOCTOR" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(0, "pharmacist")} bitis={b2} capa={[1310, 520]} konum={[1660, 440]} metin="PHARMACIST" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "new prescription")} bitis={b1} metin="NEW PRESCRIPTION?" x={960} y={150} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "don't stop")} bitis={b2} metin="DON'T STOP ON YOUR OWN" x={1010} y={150} boyut={96} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={K(1, "don't stop")} bitis={b2} ad="uyari" x={430} y={150} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(2, "sign of another")} metin="ANOTHER HEALTH PROBLEM?" x={960} y={158} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(2, "can also")} metin="Constipation can also be a sign" x={960} y={50} hiza="orta" genislik={900} boyut={34} />
      <div style={{ position: "absolute", left: 960, top: 905, transform: `translate(-50%, -50%) scale(${sd})`, opacity: ad }}>
        <Hap metin="A LASTING CHANGE → TALK ABOUT IT" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S08;
