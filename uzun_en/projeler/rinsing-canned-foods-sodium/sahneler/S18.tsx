// Sahne 18 — durulamanın küçük bedeli: C vitamini kaybı, mineraller.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1810])}>
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "wash out")} capa={[950, 520]} konum={[1090, 420]} metin="RINSE WATER" />
        <Etiket renk={RENK.yesil} t={t} bas={K(1, "Vitamin C")} bitis={K(2, "Corn")} capa={[270, 870]} konum={[200, 640]} metin="VITAMIN C" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "little") - 0.3} satirlar={s.meta.baslik!.satirlar} x={1540} y={190} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "between")} vurgu="5–28%" not="drop in vitamin C" x={1540} y={390} genislik={470} />
      <Liste t={t} x={1260} y={660} genislik={620} boyut={30} aralik={100} isaret="nokta" ogeler={[
        { bas: K(2, "Corn"), metin: "Corn and green beans: not key vitamin C sources" },
        { bas: K(2, "most minerals"), metin: "Most minerals: only slight change" },
      ]} />
    </>
  );
};

export default S18;
