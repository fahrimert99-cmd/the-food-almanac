// Sahne 35 — gece tuvaleti ve düşme.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tFluid = K(0, "fluid"), tTrip = K(1, "trip"), tDark = K(1, "in the dark");
  const tFall = K(1, "falls can happen");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={tDark} capa={[770, 795]} konum={[500, 900]} renk={RENK.altin} metin="IN THE DARK" />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.3))} taraf="sag" genislik={1000} opak={1} />
      <Not t={t} bas={tFluid} bitis={tTrip - 0.1} metin="Any drink is fluid your body has to handle" x={1380} y={430} hiza="orta" genislik={640} boyut={54} agirlik={800} />
      <BaslikBlok t={t} bas={tTrip} satirlar={s.meta.baslik!.satirlar} x={1840} y={240} boyut={120} hiza="sag" />
      <Liste t={t} x={1340} y={520} genislik={520} boyut={44} aralik={100} isaret="nokta"
        ogeler={[{ bas: K(1, "drowsy"), metin: "Still drowsy" }, { bas: K(1, "unsteady"), metin: "Unsteady" }]} />
      <Ikon t={t} bas={tFall} ad="uyari" x={1370} y={800} boyut={90} zemin={RENK.mercan} />
      <Not t={t} bas={tFall} metin="Falls can happen" x={1440} y={775} boyut={40} agirlik={800} />
    </>
  );
};

export default S35;
