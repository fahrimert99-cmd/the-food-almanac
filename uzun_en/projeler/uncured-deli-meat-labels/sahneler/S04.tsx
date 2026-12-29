// Sahne 4 — kanal tanıtımı ve ilk konu: kürleme ne yapar.
import React from "react";
import { Baslik, Hap, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sm, am] = pop(t, K(0, "The Food Almanac"), 0.55);
  const [sd, ad] = pop(t, K(1, "actually does"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])} />
      <div style={{ position: "absolute", left: 1450, top: 120, transform: `translate(-50%, -50%) scale(${sm})`, opacity: am }}>
        <Hap metin={MARKA.filigran} renk={RENK.altin} boyut={32} />
      </div>
      <Baslik t={t} bas={K(1, "start")} metin="FIRST:" x={1450} y={205} boyut={52} renk={RENK.gri} hiza="orta" />
      <Baslik t={t} bas={K(1, "curing")} metin="CURING" x={1450} y={310} boyut={150} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1450, top: 425, transform: `translate(-50%, -50%) scale(${sd})`, opacity: ad }}>
        <Hap metin="WHAT IT DOES" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

// marka adı sahnede yazılı: sağ üst filigran gizlenir
export const ayar = { filigran: false };

export default S04;
