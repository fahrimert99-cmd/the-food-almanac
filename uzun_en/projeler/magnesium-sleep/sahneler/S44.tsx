// Sahne 44 — üst sınır 350 MG; ilaçlardaki magnezyum.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "laxatives")} capa={[630, 480]} konum={[860, 250]} metin="SOME LAXATIVES" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "antacids")} capa={[800, 760]} konum={[1230, 850]} metin="SOME ANTACIDS" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "upper")} metin="UPPER LIMIT" x={1840} y={220} boyut={120} renk={RENK.lacivert} hiza="sag" />
      <VurguRozet t={t} bas={K(0, "350")} vurgu="350 MG" not="a day, for adults" x={1590} y={310} genislik={500} boyut={128} />
      <Not t={t} bas={K(0, "supplements")} metin="from supplements + medicines, not food" x={1840} y={568} hiza="sag" genislik={520} boyut={38} agirlik={800} />
      <Not t={t} bas={K(0, "unless")} metin="unless your clinician advises otherwise" x={1840} y={690} hiza="sag" genislik={480} boyut={30} />
    </>
  );
};

export default S44;
