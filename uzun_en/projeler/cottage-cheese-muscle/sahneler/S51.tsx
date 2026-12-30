// Sahne 51 — diğer protein kaynakları.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(2, "Fish")} capa={[560, 450]} konum={[420, 200]} metin="FISH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "eggs")} capa={[560, 720]} konum={[640, 900]} metin="EGGS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "soy")} capa={[860, 380]} konum={[880, 190]} metin="SOY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "beans")} capa={[290, 660]} konum={[210, 880]} metin="BEANS" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.5))} genislik={860} opak={0.9} />
      <BaslikBlok t={t} bas={0.2} satirlar={s.meta.baslik!.satirlar} x={1510} y={190} boyut={104} hiza="orta" />
      <Liste t={t} x={1180} y={440} isaret="onay" boyut={36} genislik={700} ogeler={[
        { bas: K(0, "lactose-free"), metin: "Lactose-free dairy can help" },
      ]} />
      <Liste t={t} x={1180} y={560} isaret="carpi" boyut={36} genislik={700} ogeler={[
        { bas: K(1, "true milk allergy"), metin: "True milk allergy?", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(1, "not for you")} metin="→ No cottage cheese" x={1254} y={630} boyut={36} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S51;
