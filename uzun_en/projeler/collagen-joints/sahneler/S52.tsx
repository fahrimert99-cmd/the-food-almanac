// Sahne 52 — USP işareti kaliteyi denetler, dize fayda kanıtı değildir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(0, "U S P")} capa={[500, 500]} konum={[500, 760]} metin="USP VERIFIED MARK" renk={RENK.altin} boyut={32} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "U S P")} metin="U.S. Pharmacopeia" />
      <BaslikBlok t={t} bas={K(1, "check") - 0.1} satirlar={s.meta.baslik?.satirlar ?? ["QUALITY IS NOT", "PROOF"]} x={1010} y={230} boyut={100} />
      <Liste t={t} x={1010} y={450} aralik={120} boyut={44} isaret="onay" ogeler={[
        { bas: K(0, "contains"), metin: "Contains what it lists" },
        { bas: K(0, "stated"), metin: "In the stated amounts" },
      ]} />
      <Liste t={t} x={1010} y={690} boyut={44} isaret="carpi" ogeler={[
        { bas: K(2, "doesn't"), metin: "Not proof it helps knees", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S52;
