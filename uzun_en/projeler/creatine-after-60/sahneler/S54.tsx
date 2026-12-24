// Sahne 54 — önce antrenman
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tYok = K(1, "Without");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "creatine")} capa={[620, 300]} konum={[250, 190]} metin="CREATINE" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "strength")} satirlar={b.satirlar} x={1570} y={210} boyut={104} hiza="orta" />
      <Not t={t} bas={K(0, "older")} bitis={tYok - 0.1} metin="Older adults who strength train + creatine:" x={1245} y={450} genislik={660}
        agirlik={800} />
      <Liste t={t} x={1245} y={580} aralik={110} boyut={34} genislik={640} isaret="onay" ogeler={[
        { bas: K(0, "modest"), metin: "Modest added lean tissue", bitis: tYok - 0.1 },
        { bas: K(0, "small extra"), metin: "Small extra strength boost", bitis: tYok - 0.1 },
      ]} />
      <Not t={t} bas={tYok} metin="Without training, the benefit is" x={1570} y={470} hiza="orta" genislik={660} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "weak")} vurgu="WEAK OR ABSENT" x={1570} y={550} genislik={600} boyut={74} renk={RENK.mercan} />
    </>
  );
};

export default S54;
