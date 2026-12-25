// Sahne 41: hidroklorotiyazid + hayvan verisi.
import React from "react";
import { BaslikBlok, Baslik, BolumKarti, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1820])}>
        <Etiket t={t} bas={K(0, "water pill")} capa={[330, 500]} konum={[200, 200]} metin="WATER PILL" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "hibiscus extract")} capa={[720, 420]} konum={[1000, 200]} metin="HIBISCUS" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "Hydrochlorothiazide")} metin="WATER PILLS" x={1500} y={220} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "Hydrochlorothiazide") + 0.3} metin="Hydrochlorothiazide" x={1500} y={300} hiza="orta" genislik={700} />
      <div style={{ position: "absolute", left: 1500, top: 385, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "rats"), 0.4)) }}>
        <Hap metin="RATS AND RABBITS" renk={RENK.altin} boyut={30} />
      </div>
      <Liste t={t} x={1250} y={520} aralik={130} boyut={38} genislik={680} isaret="nokta" ogeler={[
        { bas: K(1, "raised the level"), metin: "Drug level in blood: higher", renk: RENK.mercan },
        { bas: K(1, "slowed"), metin: "Body cleared it: slower", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={c[1].bas + 0.5} metin={s.meta.baslik!.not!.toUpperCase()} x={1500} y={820} hiza="orta" genislik={700} renk={RENK.altin} agirlik={800} />
    </>
  );
};

export default S41;
