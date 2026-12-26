// Sahne 2 — "bir pürüz var": kanıt çok sınırlı, haplar ayrı konu.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [30, 60, 1780])}>
        <Etiket t={t} bas={K(0, "lycopene pills")} capa={[660, 915]} konum={[1140, 860]} metin="LYCOPENE PILLS" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={0.1} satirlar={s.meta.baslik!.satirlar} x={1400} y={190} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "very limited")} vurgu="VERY LIMITED" not="the evidence, per government reviewers" x={1400} y={420}
        boyut={100} renk={RENK.mercan} genislik={640} />
      <VurguRozet t={t} bas={K(0, "another story")} vurgu="ANOTHER STORY" x={1400} y={650} boyut={58} renk={RENK.lacivert} genislik={500} />
    </>
  );
};

export default S02;
