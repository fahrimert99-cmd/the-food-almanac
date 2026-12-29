// Sahne 34 — ortak yiyecekler: sebze, meyve, tam tahıl, baklagil, kuruyemiş.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const veg = K(0, "vegetables"), fr = K(0, "fruit"), gr = K(0, "whole grains"), be = K(0, "beans"), nu = K(0, "nuts");
  const tEski = K(1, "once banned"), tAz = K(1, "linked with less");
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1790])}>
        <Etiket t={t} bas={veg} metin="VEGETABLES" capa={[440, 800]} konum={[190, 620]} renk={RENK.yesil} />
        <Etiket t={t} bas={gr} metin="WHOLE GRAINS" capa={[900, 300]} konum={[930, 140]} renk={RENK.yesil} />
        <Etiket t={t} bas={be} metin="BEANS" capa={[340, 390]} konum={[230, 180]} renk={RENK.yesil} />
        <Etiket t={t} bas={nu} metin="NUTS" capa={[1075, 630]} konum={[1090, 830]} renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={780} />
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1620} y={200} boyut={108} hiza="orta" />
      <Liste t={t} x={1450} y={400} aralik={76} boyut={38} isaret="onay" genislik={430}
        ogeler={[{ bas: veg, metin: "Vegetables" }, { bas: fr, metin: "Fruit" }, { bas: gr, metin: "Whole grains" },
          { bas: be, metin: "Beans" }, { bas: nu, metin: "Nuts" }]} />
      <Not t={t} bas={tEski} metin="ONCE BANNED, NOW PART OF IT" x={1620} y={800} hiza="orta" genislik={520} boyut={30} agirlik={800} renk={RENK.altin} />
      <Not t={t} bas={tAz} metin="linked with less trouble" x={1620} y={880} hiza="orta" genislik={520} boyut={34} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S34;
