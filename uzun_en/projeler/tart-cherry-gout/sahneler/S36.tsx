// Sahne 36 — sonuç: uyanık kalınan süre kısaldı, toplam uyku net artmadı.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "cherry blend")} capa={[700, 690]} konum={[760, 190]} metin="CHERRIES" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.5))} taraf="sag" genislik={900} />
      <BaslikBlok t={t} bas={K(0, "17") - 0.8} satirlar={b.satirlar} x={1470} y={190} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "17")} vurgu={b.vurgu!} not="awake during the night" x={1470} y={370} genislik={480} boyut={130} />
      <Not t={t} bas={K(0, "17") + 0.5} metin={b.not!} x={1470} y={600} hiza="orta" boyut={28} genislik={600} renk={RENK.gri} />
      <Ikon t={t} bas={K(1, "did not clearly")} ad="soru" x={1200} y={730} zemin={RENK.altin} />
      <Not t={t} bas={K(1, "total sleep time")} metin="Total sleep: no clear gain" x={1270} y={708} boyut={40} agirlik={800} />
      <Ikon t={t} bas={K(1, "modest")} ad="uyari" x={1200} y={850} zemin={RENK.lacivert} />
      <Not t={t} bas={K(1, "modest")} metin="The effect was modest" x={1270} y={828} boyut={40} agirlik={800} />
    </>
  );
};

export default S36;
