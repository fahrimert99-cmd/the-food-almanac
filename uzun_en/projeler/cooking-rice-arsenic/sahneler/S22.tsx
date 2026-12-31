// Sahne 22 — önce kaynatma kazandı: beyaz –73%, kahverengi –54%.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(1, "white rice")} capa={[420, 380]} konum={[330, 180]} metin="WHITE RICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "brown rice")} capa={[760, 560]} konum={[900, 200]} metin="BROWN RICE" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "Parboiling")} satirlar={b.satirlar} x={1140} y={180} boyut={104} />
      <VurguRozet t={t} bas={K(1, "73")} vurgu={b.vurgu!} not="white rice" x={1300} y={400} genislik={330} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "54")} vurgu="–54%" not="brown rice" x={1670} y={400} genislik={330} />
      <Not t={t} bas={K(2, "other three")} metin="THE OTHER THREE TREATMENTS" x={1140} y={660} boyut={30} agirlik={800} />
      <Liste t={t} x={1140} y={730} aralik={86} boyut={34} genislik={720} isaret="onay"
        ogeler={[{ bas: K(2, "white"), metin: "Lowered in white rice" }]} />
      <Liste t={t} x={1140} y={816} boyut={34} genislik={720} isaret="carpi"
        ogeler={[{ bas: K(2, "brown"), metin: "Not in brown rice", renk: RENK.mercan }]} />
    </>
  );
};

export default S22;
