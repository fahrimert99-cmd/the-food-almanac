// Sahne 21 — Alman kurumu (BfR): yutulan pullardan zarar beklenmiyor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        <Etiket t={t} bas={K(0, "swallowed")} capa={[945, 858]} konum={[1390, 890]} metin="SMALL FLAKES" renk={RENK.altin} boyut={28} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Not t={t} bas={K(0, "Germany's")} metin="Germany's risk assessment institute" x={1500} y={130} boyut={32} hiza="orta" genislik={700} />
      <BaslikBlok t={t} bas={K(0, "reassuring")} satirlar={b.satirlar} x={1500} y={290} boyut={108} hiza="orta" />
      <Liste t={t} x={1240} y={500} aralik={100} boyut={34} isaret="onay" genislik={640} ogeler={[
        { bas: K(1, "inert"), metin: "PTFE is inert" },
        { bas: K(1, "leaves the body"), metin: "Leaves the body unchanged" },
        { bas: K(1, "not expected"), metin: "No harm expected" },
      ]} />
    </>
  );
};

export default S21;
