import React from "react";
import { AbsoluteFill, Baslik, BaslikBlok, Etiket, Hap, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu,
  kelimeZamani } from "../kutuphane";

// Tek bir an: fotoğraf makinesi deklanşörü, ardından ters nedensellik ve ölçülmeyen farklar
const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTek = K(0, "single point"), tIns = K(1, "People"), tLove = K(2, "people who love");
  const flas = t > tTek ? Math.max(0, 1 - (t - tTek) / 0.35) * 0.7 : 0;
  const pPanel = eout(ilerle(t, tTek - 0.4, 0.6));
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1770])}>
        <Etiket t={t} bas={K(2, "mushrooms")} metin="MUSHROOM LOVERS" capa={[1070, 640]} konum={[1070, 840]} renk={RENK.koyuYesil} />
      </Kamera>
      <Panel a={pPanel} taraf="sag" genislik={720} />
      <BaslikBlok t={t} bas={tTek} satirlar={["ONE POINT", "IN TIME"]} x={1860} y={230} boyut={92} hiza="sag" bitis={tIns - 0.15} />
      <Baslik t={t} bas={tIns} metin="EARLY MEMORY TROUBLE" x={1860} y={240} boyut={52} hiza="sag" renk={RENK.mercan} bitis={tLove - 0.15} />
      <Liste t={t} x={1370} y={320} boyut={38} genislik={500} isaret="nokta" ogeler={[
        { bas: K(1, "cook less"), metin: "MIGHT COOK LESS", renk: RENK.altin, bitis: tLove - 0.15 },
        { bas: K(1, "shop differently"), metin: "SHOP DIFFERENTLY", renk: RENK.altin, bitis: tLove - 0.15 },
      ]} />
      <BaslikBlok t={t} bas={K(2, "live differently")} satirlar={["LIVE", "DIFFERENTLY?"]} x={1860} y={270} boyut={92} hiza="sag" />
      <Not t={t} bas={K(2, "no questionnaire")} metin="in ways no questionnaire catches" x={1860} y={440} hiza="sag" genislik={520} boyut={36} />
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flas }} />
    </>
  );
};
export default S18;
