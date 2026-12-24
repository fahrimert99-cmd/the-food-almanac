// Sahne 48 — bağımsız test mühürleri
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tFda = K(1, "FDA"), tMuhur = K(2, "Seals"), tIc = K(2, "checked"), tDegil = K(2, "not that");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])} />
      <BaslikBlok t={t} bas={K(0, "check")} satirlar={b.satirlar} x={1520} y={180} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={tFda} bitis={tMuhur - 0.1} vurgu="FDA" not="doesn't approve supplements before they're sold" x={1520} y={440}
        genislik={620} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "NSF")} vurgu="NSF" x={1370} y={420} genislik={270} boyut={88} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "USP")} vurgu="USP" x={1670} y={420} genislik={270} boyut={88} renk={RENK.koyuYesil} />
      <Not t={t} bas={tMuhur} metin="Independent testers" x={1520} y={580} hiza="orta" genislik={700} agirlik={800} />
      <Liste t={t} x={1200} y={680} aralik={100} boyut={36} genislik={700} isaret="onay"
        ogeler={[{ bas: tIc, metin: "Checked for what's inside" }]} />
      <Liste t={t} x={1200} y={780} boyut={36} genislik={700} isaret="carpi"
        ogeler={[{ bas: tDegil, metin: "Not proof it works for you", renk: RENK.mercan }]} />
    </>
  );
};

export default S48;
