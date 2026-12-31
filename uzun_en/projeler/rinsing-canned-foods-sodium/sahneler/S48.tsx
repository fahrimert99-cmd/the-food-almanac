// Sahne 48 — adım 5: öğünün bütününe bak.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// kelimeyle gelen ortalanmış hap (x,y = merkez)
const HapP: React.FC<{ t: number; bas: number; x: number; y: number; metin: string }> = ({ t, bas, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBak = K(3, "Check");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(2, "rinsed bean salad")} capa={[500, 440]} konum={[300, 890]} metin="RINSED BEAN SALAD" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "deli sandwich")} bitis={tBak - 0.2} capa={[870, 300]} konum={[880, 130]} metin="DELI SANDWICH" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "canned soup")} bitis={tBak - 0.2} capa={[1420, 500]} konum={[1660, 170]} metin="CANNED SOUP" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "bread")} capa={[870, 320]} konum={[880, 130]} metin="BREAD?" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "meat")} capa={[740, 650]} konum={[900, 890]} metin="MEAT?" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "soup")} capa={[1400, 500]} konum={[1660, 170]} metin="SOUP?" renk={RENK.altin} />
      </Kamera>
      <HapP t={t} bas={0.05} x={160} y={70} metin="STEP 5" />
      <BaslikBlok t={t} bas={K(1, "Watch")} satirlar={["WATCH THE", "WHOLE MEAL"]} x={56} y={166} boyut={76} />
      <VurguRozet t={t} bas={K(2, "salty lunch")} vurgu="SALTY LUNCH" not="it still adds up" x={1570} y={750} genislik={520} boyut={72} renk={RENK.mercan} />
    </>
  );
};

export default S48;
