import React from "react";
import { BaslikBlok, Baslik, Etiket, GorselKart, Kamera, Liste, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

// Tabak solda (gerçek öğün); sağda hücre kabı, bebek kapları ve etkenler
const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son0 = c[2].bas - 0.25, son2 = c[3].bas + 1.4;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        {/* görselin sert orta kenarını yumuşat */}
        <div style={{ position: "absolute", left: 985, top: 0, width: 110, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 68%, ${kagit(1)} 85%, ${kagit(0)})` }} />
        <Etiket t={t} bas={K(2, "real meals")} bitis={son2} capa={[640, 560]} konum={[380, 900]} metin="NOT REAL MEALS" renk={RENK.yesil} />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "keep it")} bitis={c[1].bas - 0.2} metin="KEEP IT IN" x={1500} y={440} boyut={104} hiza="orta" />
      <Baslik t={t} bas={K(0, "proportion")} bitis={c[1].bas - 0.2} metin="PROPORTION" x={1500} y={565} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={K(1, "Cells")} bitis={son0} satirlar={s.meta.baslik!.satirlar} x={1500} y={230} boyut={104} hiza="orta" />
      <GorselKart t={t} bas={K(1, "dish")} bitis={son0} gorsel="tam/09" kirp={[640, 620, 1280, 1100]} x={1500} y={650} w={500} h={375} aci={-2} etiket="CELLS IN A DISH" />
      <GorselKart t={t} bas={K(2, "baby containers")} bitis={son2} gorsel="tam/05" kirp={[420, 120, 1700, 1080]} x={1500} y={370} w={480} h={360} aci={2} etiket="BABY CONTAINERS" />
      <Liste t={t} x={1200} y={690} boyut={38} isaret="nokta" genislik={680} ogeler={[
        { bas: K(2, "stand-in liquids"), metin: "STAND-IN LIQUIDS", renk: RENK.altin, bitis: son2 },
      ]} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(3, "amount released")} metin="AMOUNT RELEASED" x={1500} y={320} boyut={88} hiza="orta" />
      <Baslik t={t} bas={K(3, "depends")} metin="DEPENDS ON" x={1500} y={430} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <Liste t={t} x={1210} y={550} aralik={115} boyut={44} genislik={680} ogeler={[
        { bas: K(3, "the container"), metin: "THE CONTAINER" },
        { bas: K(3, "what is inside"), metin: "WHAT IS INSIDE IT", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S10;
