// Sahne 49 — mikrodalganın ötesi: ambalaj ve konserve.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı hap (kütüphanedeki Hap statiktir)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, bitis = 1e9, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSon = c[3].bas;
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [20, 12, 1880])}>
        <Etiket t={t} bas={K(3, "fresh")} capa={[560, 650]} konum={[250, 500]} metin="FRESH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "frozen")} capa={[1420, 640]} konum={[1660, 440]} metin="FROZEN" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Think")} satirlar={["THINK BEYOND", "THE MICROWAVE"]} x={70} y={150} boyut={72} />
      <ZHap t={t} bas={K(2, "packaging")} bitis={tSon - 0.2} x={1610} y={220} metin="PACKAGING" renk={RENK.altin} />
      <ZHap t={t} bas={K(2, "canned foods")} bitis={tSon - 0.2} x={1610} y={320} metin="CANNED FOODS" renk={RENK.altin} />
      <AdimAkisi t={t} x={1520} y={190} boyut={30} numarali={false} adimlar={[
        { bas: K(3, "out of its bag"), metin: "OUT OF THE BAG", renk: RENK.yesil },
        { bas: K(3, "before cooking"), metin: "THEN COOK", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S49;
