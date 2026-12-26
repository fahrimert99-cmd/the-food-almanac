// Sahne 44 — dördüncü ipucu: elmayı kolay yenir hale getir.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, pop ile gelen hap
const Cip: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = (
  { t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tZor = c[3].bas;
  const cikis = tZor - 0.3;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(2, "Slice it thin")} bitis={cikis} capa={[735, 450]} konum={[250, 520]} metin="SLICE IT THIN" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(2, "grate it")} bitis={cikis} capa={[880, 345]} konum={[1420, 190]} metin="GRATE INTO OATMEAL" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(2, "chop it")} bitis={cikis} capa={[1290, 610]} konum={[1610, 440]} metin="CHOP INTO YOGURT" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={0.05} bitis={cikis} vurgu="4" x={200} y={150} genislik={170} boyut={100} />
      <BaslikBlok t={t} bas={K(1, "easy")} bitis={cikis} satirlar={["EASY", "TO EAT"]} x={70} y={350} boyut={80} />
      <Cip t={t} bas={K(3, "chewing")} metin="HARD TO CHEW OR SWALLOW?" x={1560} y={270} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(3, "soften")} satirlar={["COOK TO", "SOFTEN"]} x={1860} y={430} boyut={100} hiza="sag" />
      <Not t={t} bas={K(3, "though")} metin="Cooked apples weren't what these trials tested" x={1860} y={660} hiza="sag" genislik={340} boyut={34} />
    </>
  );
};

export default S44;
