import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, Baslik, kameraYolu, kelimeZamani } from "../kutuphane";

// Ölçüm adımları; bilek ve parmak cihazı önerilmez
const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const gec = K(2, "American Heart") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1840])}>
        <Etiket renk={RENK.lacivert} t={t} bas={K(1, "automatic")} capa={[960, 405]} konum={[900, 180]} metin="AUTOMATIC MONITOR" />
      </Kamera>
      <Liste t={t} x={1220} y={130} boyut={38} aralik={84} genislik={660} ogeler={[
        { bas: K(0, "Empty"), metin: "Empty your bladder", bitis: gec },
        { bas: K(0, "sit quietly"), metin: "Sit quietly", bitis: gec },
        { bas: K(1, "upper arm cuff"), metin: "Upper arm cuff", bitis: gec },
      ]} />
      <BaslikBlok t={t} bas={K(0, "five minutes")} bitis={gec} satirlar={b.satirlar} x={1530} y={500} boyut={110} hiza="orta" />
      <Not t={t} bas={K(1, "two readings")} bitis={gec} metin={b.not!} x={1530} y={720} hiza="orta" genislik={640} boyut={36} agirlik={800} />
      {t > gec && <KaynakEtiketi t={t} bas={gec + 0.2} y={28} metin="American Heart Association" />}
      <Baslik renk={RENK.lacivert} t={t} bas={gec + 0.3} metin="HOME MONITORS" x={1530} y={270} boyut={100} hiza="orta" />
      <Liste t={t} x={1290} y={370} boyut={44} aralik={100} genislik={560} isaret="carpi" ogeler={[
        { bas: K(2, "wrist"), metin: "Wrist monitors", renk: RENK.mercan },
        { bas: K(2, "finger"), metin: "Finger monitors", renk: RENK.mercan },
      ]} />
      <Baslik t={t} bas={K(2, "less reliable")} metin="LESS RELIABLE" x={1530} y={680} boyut={84} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S43;
