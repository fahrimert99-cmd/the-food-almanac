// Sahne 14 — asıl mesele doz.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDoz = K(1, "doses"), tBin = K(1, "thousands"), tDiyet = K(1, "typical diet");
  const s0 = tDoz - 0.15;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1830])}>
        <Etiket t={t} bas={K(1, "animal studies")} capa={[300, 700]} konum={[250, 890]} metin="ANIMAL STUDIES" renk={RENK.altin} />
        <Etiket t={t} bas={tDiyet} capa={[940, 720]} konum={[1010, 890]} metin="TYPICAL DIET" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: sol(t, s0) }}>
        <Baslik renk={RENK.lacivert} t={t} bas={c[0].bas + 0.1} metin="THE CATCH" x={1500} y={330} boyut={110} hiza="orta" />
        <Baslik t={t} bas={K(0, "amount")} metin="THE AMOUNT" x={1500} y={455} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      </div>
      <Baslik renk={RENK.lacivert} t={t} bas={tDoz} metin={s.meta.baslik!.satirlar[0]} x={1500} y={260} boyut={120} hiza="orta" />
      <Not t={t} bas={K(1, "very high")} metin={s.meta.baslik!.not!} x={1500} y={345} boyut={34} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={tBin} vurgu="THOUSANDS" not="of times a typical diet" x={1500} y={470} genislik={600} boyut={100} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S14;
