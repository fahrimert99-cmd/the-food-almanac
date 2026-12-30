// Sahne 36 — CDC önerisi: sandalye köşesi, sağda haftalık hedef
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1800])}>
        <Etiket t={t} bas={K(0, "muscle strengthening")} capa={[720, 765]} konum={[930, 640]} metin="STRENGTH" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "adults")} metin="ADULTS 65 AND OLDER" x={1440} y={150} hiza="orta" boyut={34} agirlik={800} renk={RENK.altin} genislik={700} />
      <BaslikBlok t={t} bas={K(0, "two days")} satirlar={s.meta.baslik!.satirlar} x={1440} y={290} boyut={140} hiza="orta" />
      <Not t={t} bas={K(0, "two days") + 0.7} metin={s.meta.baslik!.not!} x={1440} y={515} hiza="orta" genislik={700} boyut={32} />
      <Liste t={t} x={1150} y={640} aralik={96} boyut={36} isaret="onay" genislik={720} ogeler={[
        { bas: K(0, "balance work"), metin: "Plus balance work" },
        { bas: K(0, "150 minutes"), metin: "About 150 min moderate activity" },
      ]} />
    </>
  );
};

export default S36;
