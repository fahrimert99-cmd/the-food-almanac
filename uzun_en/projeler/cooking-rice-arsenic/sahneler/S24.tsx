// Sahne 24 — mineraller ölçüldü, B vitaminleri ölçülmedi.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "enriched white rice")} capa={[800, 700]} konum={[340, 620]} metin="ENRICHED WHITE RICE" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={80} y={200} boyut={38} genislik={620} isaret="onay" ogeler={[{ bas: K(0, "measured"), metin: "Minerals: measured" }]} />
      <Liste t={t} x={80} y={300} boyut={38} genislik={620} isaret="carpi"
        ogeler={[{ bas: K(0, "not the B"), metin: "B vitamins: not measured", renk: RENK.mercan }]} />
      <Baslik t={t} bas={K(1, "don't know")} metin="HOW WELL DO THEY SURVIVE?" x={960} y={112} boyut={88} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={K(1, "survive")} ad="soru" x={1740} y={800} boyut={140} zemin={RENK.altin} />
    </>
  );
};

export default S24;
