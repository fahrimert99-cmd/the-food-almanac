// Sahne 25 — bahçe yolu: akşam yemeği masasından yatağa; şeker uykuya yaklaştıkça işlenmesi zorlaşıyor.
import React from "react";
import { Etiket, Kamera, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [222, 132, 1476], [250, 148, 1420])}>
        <Etiket t={t} bas={K(0, "dinner trials")} capa={[540, 560]} konum={[540, 250]} metin="DINNER TRIALS" renk={RENK.altin} boyut={28} />
        <Parcaciklar t={t} bas={K(1, "nearer")} kaynak={[760, 640]} hedef={[1350, 610]} adet={34} aralik={0.11} omur={1.8}
          kavis={-60} boyut={8} yayilma={60} hedefYayilma={90} tohum="s25" />
        <Etiket t={t} bas={K(1, "sleep")} capa={[1370, 590]} konum={[1200, 830]} metin="NEARER TO SLEEP" renk={RENK.lacivert} boyut={28} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "harder")} vurgu="HARDER" not="for the body to handle" x={960} y={90} renk={RENK.mercan}
        genislik={420} boyut={80} />
    </>
  );
};

export default S25;
