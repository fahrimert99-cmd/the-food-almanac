// Sahne 27 — uyarı: fayda yaklaşık iki ay sonra kaybolmuş.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(1, "two months");
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 50, 1780])}>
        <Etiket t={t} bas={K(1, "juice")} capa={[800, 720]} konum={[960, 460]} metin="THE JUICE" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "2023 analysis")} />}
      <BaslikBlok t={t} bas={K(0, "catch")} satirlar={["THE CATCH"]} x={1470} y={420} boyut={120} hiza="orta" bitis={K(1, "benefit") - 0.3} />
      <BaslikBlok t={t} bas={K(1, "benefit")} satirlar={["BENEFIT LOST"]} x={1470} y={290} boyut={90} hiza="orta" renkler={[RENK.mercan]} />
      <BaslikBlok t={t} bas={iki} satirlar={s.meta.baslik!.satirlar} x={1470} y={470} boyut={130} hiza="orta" />
      <Not t={t} bas={iki + 0.6} metin={s.meta.baslik!.not!} x={1470} y={710} hiza="orta" boyut={40} genislik={600} />
    </>
  );
};

export default S27;
