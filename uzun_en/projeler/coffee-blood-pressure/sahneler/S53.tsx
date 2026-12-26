// Sahne 53 — özet: yıllar içinde risk ve yaşlılar (parktaki çift).
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Older adults") - 0.2;
  const panel = eout(ilerle(t, 0.1, 0.6));
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(1, "Older adults")} capa={[860, 650]} konum={[500, 440]} metin="OLDER ADULTS" renk={RENK.altin} />
      </Kamera>
      <Panel a={panel} taraf="sag" genislik={760} />
      <BaslikBlok t={t} bas={K(0, "Over years")} bitis={gec} satirlar={["OVER", "YEARS"]} x={1860} y={240} boyut={104} hiza="sag" />
      <VurguRozet t={t} bas={K(0, "no higher risk")} bitis={gec} vurgu="MOSTLY NO" not="HIGHER RISK OF HYPERTENSION"
        x={1630} y={500} genislik={480} boyut={88} renk={RENK.yesil} />
      <BaslikBlok t={t} bas={K(1, "may respond more")} satirlar={["MAY RESPOND", "MORE"]} x={1860} y={260} boyut={82} hiza="sag" />
      <Not t={t} bas={K(1, "already")} metin="If they already have it" x={1860} y={430} hiza="sag" genislik={520} />
      <VurguRozet t={t} bas={K(1, "evidence")} vurgu="MIXED" not="THE EVIDENCE" x={1650} y={510}
        genislik={380} boyut={96} />
    </>
  );
};

export default S53;
