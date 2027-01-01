// Sahne 52 — adım 3: "prewashed" torbalı yeşillik olduğu gibi yenir; markette sağlam ve soğuk olanı seç.
import React from "react";
import {
  BaslikBlok, Etiket, Kamera, RENK, KaynakEtiketi, Liste, Not, SP, kameraYolu, kelimeZamani,
} from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const market = K(2, "at the store");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 30, 1760])}>
        <Etiket t={t} bas={K(1, "bagged greens")} renk={RENK.lacivert} capa={[1260, 300]} konum={[1600, 570]} metin="BAGGED GREENS" bitis={market - 0.2} />
      </Kamera>
      <KaynakEtiketi t={t} metin="STEP 3" />
      <BaslikBlok t={t} bas={K(1, "prewashed")} satirlar={["“PREWASHED”"]} x={70} y={270} boyut={92} bitis={market - 0.2} />
      <Not t={t} bas={K(1, "eat them")} metin="Eat them as they are" x={74} y={345} boyut={38} agirlik={800} bitis={market - 0.2} />
      <Not t={t} bas={K(1, "without picking up")} metin="No new germs from the sink" x={74} y={405} boyut={32} genislik={520} bitis={market - 0.2} />
      <BaslikBlok t={t} bas={market} satirlar={["AT THE STORE"]} x={70} y={270} boyut={80} />
      <Liste t={t} x={70} y={350} boyut={36} aralik={84} genislik={520} isaret="onay" ogeler={[
        { bas: K(2, "unbruised"), metin: "UNBRUISED PRODUCE" },
        { bas: K(2, "cold cut"), metin: "COLD CUT ITEMS" },
      ]} />
    </>
  );
};

export default S52;
