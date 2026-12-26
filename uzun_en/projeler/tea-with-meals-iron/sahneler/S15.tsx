// Sahne 15 — 1999 ekmek öğünü deneyi: siyah çay %79–94.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <Etiket t={t} bas={K(0, "bread meal")} bitis={K(2, "polyphenols") - 0.2} capa={[640, 720]} konum={[1010, 900]} renk={RENK.altin} metin="BREAD MEAL" />
        <Etiket t={t} bas={K(1, "Black tea")} capa={[330, 260]} konum={[720, 165]} renk={RENK.altin} metin="BLACK TEA" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "1999")} />
      <BaslikBlok t={t} bas={K(1, "Black tea")} satirlar={b.satirlar} x={1540} y={270} boyut={116} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "79")} vurgu={b.vurgu!} not={b.not} x={1540} y={370} genislik={520} boyut={118} />
      <Not t={t} bas={K(2, "polyphenols")} metin="MORE POLYPHENOLS" x={1540} y={650} hiza="orta" genislik={640} agirlik={800} boyut={38} />
      <Not t={t} bas={K(2, "stronger")} metin="→ tended to be a stronger effect" x={1540} y={720} hiza="orta" genislik={640} boyut={32} renk={RENK.koyuYesil} />
    </>
  );
};

export default S15;
