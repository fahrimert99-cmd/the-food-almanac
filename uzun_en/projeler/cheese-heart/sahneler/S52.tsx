import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Etiket karşılaştırma: Swiss ve yarım yağlı mozzarella
const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cip = (bas: number, x: number, metin: string) => {
    const [sc, a] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 215, transform: `translate(-50%, 0) scale(${sc})`, opacity: a }}>
        <Hap metin={metin} renk={RENK.mercan} boyut={30} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(1, "Swiss")} capa={[640, 560]} konum={[270, 340]} metin="SWISS" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "lower sodium")} capa={[600, 720]} konum={[350, 895]} metin="LOWER SODIUM" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "part skim")} capa={[1120, 735]} konum={[1100, 895]} metin="PART-SKIM MOZZARELLA" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "compare labels")} metin="COMPARE LABELS" x={960} y={130} boyut={100} hiza="orta" renk={RENK.lacivert} />
      {cip(K(0, "sodium"), 800, "SODIUM")}
      {cip(K(0, "saturated"), 1120, "SATURATED FAT")}
      <VurguRozet t={t} bas={K(1, "about half")} vurgu="≈ HALF" not="the saturated fat of cheddar" x={1640} y={290} genislik={430} />
    </>
  );
};
export default S52;
