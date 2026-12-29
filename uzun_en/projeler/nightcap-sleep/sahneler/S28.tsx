// Sahne 28 — merak köprüsü: mehtaplı yatak odası, yazılar sağ duvarda. Kâğıt çerçeve kadraj dışında.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const x = 1460;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [72, 36, 1770], [110, 62, 1680])}>
        <Etiket t={t} bas={K(0, "a drink")} capa={[700, 645]} konum={[300, 560]} metin="A DRINK" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Not t={t} bas={K(0, "Coming")} metin="COMING UP" x={x} y={115} boyut={34} renk={RENK.altin} hiza="orta" agirlik={800} />
      <Baslik t={t} bas={K(0, "one group")} metin="ONE GROUP" x={x} y={240} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "more breathing")} metin="MORE BREATHING" x={x} y={360} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(0, "pauses")} metin="PAUSES AT NIGHT" x={x} y={448} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "don't know")} metin="Many don't know they're in it" x={x} y={520} boyut={38} hiza="orta" genislik={700} />
    </>
  );
};

export default S28;
