// Sahne 23 — mineraller: çinko düşmedi, diğer kayıplar benzer ya da daha az.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 50, 1830], [0, 0, 1920])}>
        <Etiket t={t} bas={0.6} capa={[560, 520]} konum={[560, 250]} metin="RICE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "minerals")} metin={b.satirlar[0]} x={1150} y={230} boyut={160} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "fairly good")} metin={b.not!} x={1154} y={340} boyut={46} />
      <Liste t={t} x={1150} y={480} boyut={40} genislik={720} isaret="onay" ogeler={[{ bas: K(1, "Zinc"), metin: "Zinc" }]} />
      <Not t={t} bas={K(1, "not drop")} metin="No significant drop" x={1228} y={540} boyut={32} />
      <Liste t={t} x={1150} y={660} boyut={40} genislik={720} isaret="onay" ogeler={[{ bas: K(1, "losses"), metin: "Other minerals" }]} />
      <Not t={t} bas={K(1, "similar")} metin="Losses similar or smaller" x={1228} y={720} boyut={32} />
      <Not t={t} bas={K(1, "reported")} metin="than reported for cooking in lots of water" x={1228} y={766} boyut={32} genislik={440} />
    </>
  );
};

export default S23;
