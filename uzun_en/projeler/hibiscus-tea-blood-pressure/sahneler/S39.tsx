// Sahne 39: hafif idrar söktürücü etki; sağ panelde adım adım.
import React from "react";
import { BaslikBlok, Baslik, BolumKarti, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tMed = K(1, "medicine cautions");
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1820])}>
        <Etiket t={t} bas={K(0, "water pill")} bitis={c[1].bas} capa={[250, 300]} konum={[650, 150]} metin="WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "third")} bitis={c[1].bas} capa={[200, 800]} konum={[700, 860]} metin="HIBISCUS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "water pill") - 0.1} satirlar={["WATER PILL", "EFFECT?"]} x={1420} y={220} boyut={110} hiza="orta" />
      <Not t={t} bas={K(0, "mainly in animals")} metin="Seen mainly in animals" x={1420} y={440} hiza="orta" genislik={760} />
      <Liste t={t} x={1150} y={550} boyut={38} genislik={700} isaret="nokta" ogeler={[
        { bas: K(0, "more sodium"), metin: "More sodium", renk: RENK.altin },
        { bas: K(0, "urine"), metin: "Leaves in the urine", renk: RENK.altin },
      ]} />
      <Ikon t={t} bas={c[1].bas} ad="uyari" x={1180} y={800} zemin={RENK.mercan} />
      <Not t={t} bas={tMed} metin="Matters for medicine cautions" x={1250} y={777} boyut={34} agirlik={800} />
    </>
  );
};

export default S39;
