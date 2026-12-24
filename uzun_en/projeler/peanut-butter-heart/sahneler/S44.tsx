// Sahne 44 — sodyum: tuzlu kavanozlar ~150 mg, tuzsuzlar neredeyse sıfır.
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const tTuz = K(0, "salt"), tCok = K(1, "many salted jars"), t150 = K(1, "150 milligrams");
  const tAz = K(1, "unsalted"), tYok = K(1, "almost none");
  const tBas = K(2, "blood pressure"), tHaf = K(2, "weeks and months");
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={tTuz} capa={[370, 560]} konum={[800, 260]} metin="SALT" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, tCok - 0.4, 0.6))} genislik={800} opak={0.9} />
      <BaslikBlok t={t} bas={K(0, "next thing")} satirlar={b.satirlar} x={1480} y={170} boyut={104} hiza="orta" />
      <Not t={t} bas={tCok} metin="SODIUM PER SERVING" x={1480} y={250} hiza="orta" genislik={700} boyut={30} agirlik={800} renk={RENK.altin} />
      <CubukGrafik t={t} bas={t150} x={1180} y={420} w={600} h={300} maks={165} cubuklar={[
        { etiket: "MANY SALTED", deger: 150, metin: "≈150 mg", renk: RENK.mercan, bas: t150 },
        { etiket: "UNSALTED", deger: 3, metin: "≈ NONE", renk: RENK.yesil, bas: tYok - 0.2 > tAz ? tYok - 0.2 : tAz },
      ]} />
      <Not t={t} bas={tBas} metin="Watching blood pressure?" x={1480} y={810} hiza="orta" genislik={700} boyut={38} agirlik={800} />
      <Not t={t} bas={tHaf} metin="It adds up over weeks and months" x={1480} y={866} hiza="orta" genislik={700} boyut={34} renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S44;
