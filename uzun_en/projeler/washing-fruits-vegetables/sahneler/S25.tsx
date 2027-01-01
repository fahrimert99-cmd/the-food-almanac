// Sahne 25 — sirkenin gücü: %5 asetik asit.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGuc = K(0, "strength"), tBelirsiz = K(0, "isn't fully clear");
  const tAsit = K(1, "5 percent"), tMarket = K(1, "store vinegar"), tCok = K(1, "far more"), tLavabo = K(1, "splash in a sink");
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [20, 10, 1870], [70, 40, 1780])}>
        <Etiket t={t} bas={tMarket} capa={[520, 440]} konum={[300, 800]} metin="LIKE STORE VINEGAR" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tGuc} satirlar={["HOW STRONG?"]} x={1420} y={250} boyut={100} hiza="orta" bitis={tAsit - 0.1} />
      <Ikon t={t} bas={tBelirsiz} ad="soru" x={1420} y={420} boyut={110} zemin={RENK.altin} bitis={tAsit - 0.1} />
      <Not t={t} bas={tBelirsiz} metin="The paper isn't fully clear" x={1420} y={500} hiza="orta" genislik={640} bitis={tAsit - 0.1} />
      <VurguRozet t={t} bas={tAsit} vurgu="5%" not="acetic acid, as reported" x={1420} y={260} genislik={520} boyut={170} />
      <BaslikBlok t={t} bas={tCok} satirlar={["FAR MORE THAN", "A SINK SPLASH"]} x={1530} y={640} boyut={74} hiza="orta" />
      <Ikon t={t} bas={tLavabo} ad="uyari" x={1530} y={850} boyut={90} zemin={RENK.altin} />
    </>
  );
};

export default S25;
