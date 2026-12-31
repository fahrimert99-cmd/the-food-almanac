// Sahne 5 — terazi ve tuz; sol sütunda lezzet/doku → sodyum → mg → porsiyon.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik1 = K(1, "sodium") - 0.5, cik2 = c[2].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        <Etiket t={t} bas={K(1, "salt")} capa={[640, 800]} konum={[230, 820]} metin="SALT" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "Salt helps")} bitis={cik1} metin="SALT HELPS KEEP" x={76} y={250} boyut={34} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={K(0, "flavor")} bitis={cik1} metin="FLAVOR" x={72} y={380} boyut={120} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "texture")} bitis={cik1} metin="TEXTURE" x={72} y={515} boyut={120} renk={RENK.koyuYesil} />

      <Baslik t={t} bas={K(1, "sodium")} bitis={cik2} metin="SODIUM" x={72} y={300} boyut={150} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "sodium") + 0.3} bitis={cik2} metin="the part that matters for blood pressure" x={78} y={395} boyut={36} genislik={470} />
      <VurguRozet t={t} bas={K(1, "milligrams")} bitis={cik2} vurgu="MG" not="measured in milligrams" x={270} y={520} genislik={390} />

      <BaslikBlok t={t} bas={K(2, "per serving")} satirlar={["PER", "SERVING"]} x={72} y={330} boyut={128} />
      <Not t={t} bas={K(2, "on the label")} metin="listed on the label" x={78} y={545} boyut={40} />
    </>
  );
};

export default S05;
