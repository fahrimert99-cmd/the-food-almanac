// Sahne 57 — kavanoz seçimi: kontrol listesi ve porsiyon.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Panel, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/57" sinirla={false} pencere={kameraYolu(t, s.sure, [270, 30, 1860], [300, 55, 1780])}>
        <Etiket t={t} bas={K(0, "jar")} capa={[900, 500]} konum={[500, 190]} metin="PEANUT BUTTER" renk={RENK.altin} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={900} opak={0.97} />
      <Baslik t={t} bas={K(0, "Choose")} metin="CHECK THE JAR" x={1250} y={250} boyut={80} renk={RENK.koyuYesil} />
      <Liste t={t} x={1250} y={350} aralik={104} boyut={38} isaret="onay" genislik={640} ogeler={[
        { bas: K(0, "short ingredient"), metin: "SHORT INGREDIENT LIST" },
        { bas: K(0, "sodium"), metin: "SODIUM" },
        { bas: K(0, "added sugar"), metin: "ADDED SUGAR" },
      ]} />
      <VurguRozet t={t} bas={K(0, "about 2")} vurgu="≈ 2 TBSP" not="PORTION" x={1545} y={700} genislik={440} boyut={96} />
    </>
  );
};

export default S57;
