// Sahne 48 — adım dört: kahvaltı düzenini sabit tut.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tVer = K(2, "don't need");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 45, 1780])}>
        <Etiket t={t} bas={K(1, "fiber")} capa={[420, 590]} konum={[260, 150]} metin="FIBER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "soy")} capa={[1135, 720]} konum={[1440, 860]} metin="SOY" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "walnuts")} capa={[610, 390]} konum={[720, 150]} metin="WALNUTS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Keep")} satirlar={s.meta.baslik!.satirlar} x={1860} y={330} boyut={110} hiza="sag" />
      <Not t={t} bas={K(1, "breakfast habits")} metin="Breakfast habits" x={1860} y={530} boyut={40} hiza="sag" />
      <Ikon t={t} bas={tVer} ad="onay" x={1800} y={690} />
      <div style={{ position: "absolute", right: 60, top: 760, opacity: eout(ilerle(t, tVer, 0.4)), fontFamily: INTER, fontWeight: 800,
        fontSize: 34, color: RENK.koyuYesil }}>NO NEED TO GIVE UP</div>
    </>
  );
};

export default S48;
