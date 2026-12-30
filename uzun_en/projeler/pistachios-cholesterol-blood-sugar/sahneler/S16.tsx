// Sahne 16 — büyük porsiyonda LDL düşüşü. Sağ yarı boş kâğıt: rakamlar orada.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, BaslikBlok, VurguRozet, Not, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1830], [0, 0, 1740])}>
        <Etiket t={t} bas={K(0, "larger portion")} capa={[420, 500]} konum={[200, 780]} metin="PISTACHIOS" renk={RENK.yesil} />
      </Kamera>
      {b && <BaslikBlok t={t} bas={K(0, "LDL")} satirlar={b.satirlar} x={1480} y={190} boyut={110} hiza="orta" />}
      {b?.vurgu && <VurguRozet t={t} bas={K(0, "12 percent")} vurgu={b.vurgu} not={b.not} x={1480} y={400} genislik={520} boyut={140} />}
      <Not t={t} bas={K(0, "without pistachios")} metin="vs. the diet without pistachios" x={1480} y={630} hiza="orta" boyut={32} genislik={700} />
      <VurguRozet t={t} bas={K(1, "8 percent")} vurgu="−8%" not="total cholesterol" x={1480} y={710} genislik={420} boyut={96} renk={RENK.yesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S16;
