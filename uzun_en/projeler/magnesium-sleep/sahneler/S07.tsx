// Sahne 7: sinir hücresi; bir sinyali yatıştırma, diğerini destekleme teorisi
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t2 = K(1, "It's plausible");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 26, 1830], [0, 0, 1920])}>
        <Parcaciklar t={t} bas={K(0, "calming one")} kaynak={[560, 250]} hedef={[570, 600]} adet={22} kavis={-40} tohum="s7" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "theory")} satirlar={b.satirlar} x={1440} y={230} boyut={112} hiza="orta" />
      <Liste t={t} x={1150} y={460} aralik={110} boyut={38} genislik={720} isaret="nokta" ogeler={[
        { bas: K(0, "quiet"), metin: "QUIET AN EXCITATORY SIGNAL", renk: RENK.mercan, bitis: t2 - 0.1 },
        { bas: K(0, "support"), metin: "SUPPORT A CALMING ONE", renk: RENK.yesil, bitis: t2 - 0.1 },
      ]} />
      <Not t={t} bas={t2 + 0.35} metin="It's plausible." x={1440} y={480} boyut={48} hiza="orta" genislik={700} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "isn't proof")} vurgu="NOT PROOF" not="a theory isn't proof a tablet will help" x={1440} y={580} genislik={700} boyut={100} renk={RENK.mercan} />
    </>
  );
};

export default S07;
