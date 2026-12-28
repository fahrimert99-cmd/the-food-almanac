// Sahne 5 — NIDDK tanımı
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Liste, Not, SP, RENK, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, c = s.cumleler;
  const tBit = c[1].bas - 0.1, tNorm = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1820])} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "National")} />}
      <BaslikBlok t={t} bas={K(0, "fewer than")} satirlar={m.baslik!.satirlar} x={1540} y={220} boyut={116} hiza="orta" />
      <Not t={t} bas={K(0, "bowel movements")} metin="bowel movements" x={1540} y={420} boyut={38} hiza="orta" genislik={600} />
      <Liste t={t} x={1340} y={530} aralik={90} boyut={42} genislik={520} isaret="nokta" ogeler={[
        { bas: K(0, "hard"), metin: "HARD", renk: RENK.mercan, bitis: tBit },
        { bas: K(0, "dry"), metin: "DRY", renk: RENK.mercan, bitis: tBit },
        { bas: K(0, "lumpy"), metin: "LUMPY", renk: RENK.mercan, bitis: tBit },
        { bas: K(0, "difficult to pass"), metin: "HARD TO PASS", renk: RENK.mercan, bitis: tBit },
      ]} />
      <Not t={t} bas={K(1, "never quite finished")} bitis={tNorm - 0.1} metin="Feeling never quite finished" x={1540} y={580}
        boyut={52} hiza="orta" genislik={560} agirlik={800} renk={RENK.mercan} />
      <Not t={t} bas={K(2, "differs")} metin="Normal differs from person to person" x={1540} y={580} boyut={52} hiza="orta"
        genislik={560} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S05;
