// Sahne 9 — chia'daki bitkisel omega-3 (ALA).
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        <Etiket t={t} bas={K(0, "Chia")} capa={[470, 540]} konum={[330, 250]} renk={RENK.koyuYesil} metin="CHIA SEEDS" />
        <Etiket t={t} bas={K(0, "ALA")} capa={[300, 700]} konum={[420, 920]} renk={RENK.koyuYesil} metin="ALA" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "plant")} satirlar={b.satirlar} x={1440} y={300} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "five")} vurgu={b.vurgu!} not={b.not} x={1440} y={570} genislik={520} boyut={150} />
      <KaynakEtiketi t={t} metin={m.etiket!} bas={K(1, "National")} />
    </>
  );
};

export default S09;
