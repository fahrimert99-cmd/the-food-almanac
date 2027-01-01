// Sahne 59 — hiçbir yöntem her şeyi gidermez; iyi yıka, dikkat et, yemeye devam et.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const keep = K(1, "keep enjoying");
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(1, "fruits")} capa={[640, 400]} konum={[250, 470]} metin="FRUITS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "vegetables")} capa={[1540, 570]} konum={[1660, 390]} metin="VEGETABLES" renk={RENK.koyuYesil} />
      </Kamera>
      <div style={{ opacity: sol(t, c[1].bas - 0.2) }}>
        <Baslik t={t} bas={K(0, "No method")} metin="NO METHOD REMOVES" x={960} y={140} boyut={88} hiza="orta" renk={RENK.lacivert} />
        <Baslik t={t} bas={K(0, "everything")} metin="EVERYTHING" x={960} y={250} boyut={88} hiza="orta" renk={RENK.mercan} />
      </div>
      <Liste t={t} x={90} y={90} aralik={84} boyut={36} genislik={900} ogeler={[
        { bas: K(1, "Wash well"), metin: "WASH WELL", bitis: keep - 0.2 },
        { bas: K(1, "extra care"), metin: "EXTRA CARE: SPROUTS & CUT FRUIT", renk: RENK.altin, bitis: keep - 0.2 },
      ]} />
      <Not t={t} bas={K(1, "as you get")} bitis={keep - 0.2} metin="as you get older" x={162} y={248} boyut={34} agirlik={800} />
      <Baslik t={t} bas={keep} metin="KEEP ENJOYING" x={960} y={170} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S59;
