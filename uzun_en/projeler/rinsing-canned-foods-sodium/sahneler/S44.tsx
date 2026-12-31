// Sahne 44 — adım 1: konserveleri karşılaştır.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// kelimeyle gelen ortalanmış hap (x,y = merkez)
const HapP: React.FC<{ t: number; bas: number; x: number; y: number; metin: string }> = ({ t, bas, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFark = K(3, "Brands"), tTest = K(4, "In the USDA"), tPeas = K(4, "canned peas");
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [20, 11, 1880], [80, 45, 1760])}>
        <Etiket t={t} bas={K(2, "sodium")} bitis={tTest - 0.2} capa={[790, 290]} konum={[360, 540]} metin="SODIUM PER SERVING" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "low sodium")} bitis={tTest - 0.2} capa={[1140, 230]} konum={[1590, 260]} metin="LOW SODIUM" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "no salt added")} bitis={tTest - 0.2} capa={[1160, 370]} konum={[1600, 480]} metin="NO SALT ADDED" renk={RENK.yesil} />
      </Kamera>
      <Ikon t={t} bas={0.05} ad="ok" x={106} y={175} boyut={80} zemin={RENK.altin} />
      <HapP t={t} bas={0.05} x={260} y={175} metin="STEP 1" />
      <BaslikBlok t={t} bas={K(1, "Compare")} satirlar={["COMPARE", "CANS"]} x={66} y={300} boyut={96} />
      <Not t={t} bas={tFark} metin="Brands differ." x={70} y={680} boyut={46} agirlik={800} />
      <VurguRozet t={t} bas={K(4, "210")} vurgu="210–328" not="mg sodium per 100 g" x={1610} y={340} genislik={480} boyut={112} />
      <HapP t={t} bas={tPeas} x={1610} y={285} metin="CANNED PEAS" />
      <KaynakEtiketi t={t} bas={tTest} metin="USDA · Haytowitz · 2011" y={48} />
    </>
  );
};

export default S44;
