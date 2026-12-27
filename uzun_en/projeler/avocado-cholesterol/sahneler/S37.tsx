// Sahne 37 — doymamış yağ takası: bitkisel yağ denemelerinde kalp-damar hastalığı ~%30 daha az.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, Not, eout, ilerle, kameraYolu, kelimeZamani, kagit } from "../kutuphane";

// görsel kenarlarını kâğıda yumuşatır (dikiş izi kalmasın)
const Kenar: React.FC = () => (
  <>
    {["right", "left", "bottom", "top"].map((y) => (
      <div key={y} style={{ position: "absolute", left: -2, top: -2, width: 1924, height: 1084,
        background: `linear-gradient(to ${y}, ${kagit(1)} 0px, ${kagit(0)} 90px)` }} />
    ))}
  </>
);

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAv = K(2, "not avocados");
  return (
    <>
      <Kamera gorsel="tam/37" sinirla={false} pencere={kameraYolu(t, s.sure, [-360, 10, 1980], [-340, 25, 1920])}>
        <Kenar />
        <Etiket t={t} bas={K(1, "vegetable oils")} capa={[900, 440]} konum={[560, 340]} metin="VEGETABLE OILS" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tAv} capa={[1270, 700]} konum={[1350, 390]} metin="NOT TESTED" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.05, 0.5))} taraf="sol" genislik={520} opak={0.9} />
      <BaslikBlok t={t} bas={K(0, "Unsaturated swaps")} satirlar={["UNSATURATED", "SWAPS"]} x={60} y={250} boyut={84} />
      <VurguRozet t={t} bas={K(1, "30 percent")} vurgu="≈30%" not="less cardiovascular disease" x={285} y={500} genislik={440} boyut={130} renk={RENK.yesil} />
      <Not t={t} bas={tAv} metin="Trials tested oils, not avocados" x={60} y={780} boyut={34} genislik={420} agirlik={800} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S37;
