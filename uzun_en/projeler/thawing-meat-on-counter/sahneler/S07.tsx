// Sahne 7 — dondurmak öldürmez, bekletir.
import React from "react";
import { BaslikBlok, Etiket, Ikon, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tOnce = K(1, "before"), tCogal = K(1, "multiply");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "raw meat")} capa={[620, 590]} konum={[330, 960 - 80]} metin="RAW MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={tOnce} capa={[990, 220]} konum={[1290, 130 + 40]} metin="ALREADY THERE" renk={RENK.lacivert} />
      </Kamera>
      <Ikon t={t} bas={K(0, "sterile")} ad="carpi" x={1250} y={330} boyut={90} zemin={RENK.mercan} />
      <Not t={t} bas={K(0, "sterile")} metin="NOT STERILE" x={1320} y={307} boyut={36} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "freezer") - 0.2} satirlar={m.baslik!.satirlar} x={1480} y={470} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={tCogal} vurgu="ABOVE 40°F" not="bacteria can begin to multiply" x={1480} y={700} genislik={520} boyut={84} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S07;
