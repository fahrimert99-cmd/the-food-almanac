// Sahne 33 — 65 yaş üstünde anemi: ulusal tarama, erkek ~%11, kadın ~%10.
import React from "react";
import { BaslikBlok, CubukGrafik, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])} />
      <BaslikBlok t={t} bas={K(0, "Anemia")} satirlar={m.baslik!.satirlar} x={1520} y={160} boyut={92} hiza="orta" />
      <Not t={t} bas={K(1, "national survey")} metin="NATIONAL SURVEY · 1988–1994" x={1520} y={320} hiza="orta" boyut={30} agirlik={800} genislik={660} />
      <VurguRozet t={t} bas={K(1, "about")} vurgu={m.baslik!.vurgu!} not="aged 65 and older" x={1520} y={380} />
      <CubukGrafik t={t} bas={K(1, "11 percent")} x={1240} y={690} w={560} h={180} maks={12}
        cubuklar={[
          { etiket: "MEN", deger: 11, metin: "~11%", renk: RENK.lacivert, bas: K(1, "11 percent") },
          { etiket: "WOMEN", deger: 10, metin: "~10%", renk: RENK.koyuYesil, bas: K(1, "10 percent") },
        ]} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "national survey")} />}
    </>
  );
};

export default S33;
