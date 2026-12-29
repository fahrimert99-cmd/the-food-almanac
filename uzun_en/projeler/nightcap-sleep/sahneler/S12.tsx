// Sahne 12 — ikinci yarı daha bölünmüş; uyku yardımcısı olarak kullanılmamalı.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKisa = K(1, "short term"), tYok = K(1, "should not");
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "disturbed") - 0.1} capa={[660, 640]} konum={[900, 250]} metin="MORE DISTURBED" renk={RENK.mercan} boyut={28} />
      </Kamera>
      <Not t={t} bas={K(1, "lead author") - 0.1} metin="The lead author cautioned:" x={1610} y={180} hiza="orta" boyut={30} genislik={540} />
      <Not t={t} bas={tKisa - 0.2} metin="It only seems to help in the short term" x={1610} y={250} hiza="orta" boyut={42} agirlik={800} genislik={520} />
      <BaslikBlok t={t} bas={tYok - 0.1} satirlar={s.meta.baslik!.satirlar} x={1610} y={520} boyut={120} hiza="orta" />
      <Ikon t={t} bas={K(1, "sleep aid") - 0.1} ad="carpi" x={1610} y={800} boyut={110} zemin={RENK.mercan} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S12;
