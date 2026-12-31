// Sahne 23 — düzenleyiciler BPA'da tam hemfikir değil; FDA görüşü.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, Not, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "BPA")} capa={[1300, 640]} konum={[1660, 800]} metin="METAL CAN" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "do not")} satirlar={["REGULATORS", "DIFFER", "ON BPA"]} x={60} y={210} boyut={74} />
      <Not t={t} bas={K(1, "American")} metin="U.S. FDA SAYS" x={1690} y={245} boyut={30} hiza="orta" agirlik={800} />
      <VurguRozet t={t} bas={K(1, "safe")} vurgu="SAFE" not="at levels currently found in foods" x={1690} y={300} genislik={390} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={c[2].bas + 0.5} vurgu="WILL UPDATE" not="and act, if the evidence calls for it" x={1690} y={565} genislik={390} boyut={58} />
    </>
  );
};

export default S23;
