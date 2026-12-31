// Sahne 47 — adım 4: tuzsuz lezzet.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// kelimeyle gelen ortalanmış hap (x,y = merkez)
const HapP: React.FC<{ t: number; bas: number; x: number; y: number; metin: string }> = ({ t, bas, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYag = K(3, "olive oil");
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 17, 1860])}>
        <Parcaciklar t={t} bas={tYag} kaynak={[1100, -10]} hedef={[950, 440]} adet={36} aralik={0.08} omur={1.3}
          yayilma={40} kavis={0} hedefYayilma={220} renk="#D9A520" tohum="yag" boyut={8} />
        <Etiket t={t} bas={K(2, "garlic")} capa={[1300, 860]} konum={[1690, 890]} metin="GARLIC" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "onion")} capa={[920, 385]} konum={[900, 120]} metin="ONION" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "lemon")} capa={[690, 280]} konum={[540, 120]} metin="LEMON" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "black pepper")} capa={[1520, 420]} konum={[1720, 250]} metin="BLACK PEPPER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "herbs")} capa={[480, 880]} konum={[180, 750]} metin="HERBS" renk={RENK.yesil} />
      </Kamera>
      <HapP t={t} bas={0.05} x={180} y={170} metin="STEP 4" />
      <BaslikBlok t={t} bas={K(1, "Add flavor")} satirlar={["ADD", "FLAVOR"]} x={66} y={300} boyut={96} />
      <HapP t={t} bas={K(2, "vinegar")} x={200} y={560} metin="VINEGAR" />
      <HapP t={t} bas={tYag} x={1260} y={120} metin="OLIVE OIL" />
      <Not t={t} bas={K(3, "carry")} metin="helps carry the flavors" x={1780} y={520} hiza="orta" genislik={250} boyut={36} agirlik={800} />
    </>
  );
};

// biber değirmeni filigran köşesine uzanıyor
export const ayar = { filigran: false };

export default S47;
