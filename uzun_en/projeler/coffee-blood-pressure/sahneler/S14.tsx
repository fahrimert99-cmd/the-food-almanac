// Sahne 14 — kahvedeki diğer bitki bileşikleri; henüz bir kuram.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// ortalanmış, yaylanarak gelen hap (x,y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number; renk?: string }> = ({
  t, bas, bitis = 1e9, metin, x, y, renk = RENK.altin,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t3 = K(2, "That idea") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1810])}>
        <Parcaciklar t={t} bas={K(1, "hundreds")} kaynak={[620, 520]} hedef={[1050, 800]} adet={30} aralik={0.14} boyut={8} renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "plant compounds")} bitis={t3} metin="PLANT COMPOUNDS" capa={[700, 420]} konum={[1080, 630]} renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "coffee")} satirlar={s.meta.baslik!.satirlar} x={1540} y={200} boyut={116} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "hundreds")} vurgu="HUNDREDS" not="of other plant compounds" x={1540} y={440} genislik={520} bitis={t3} />
      <H t={t} bas={K(1, "may offset")} bitis={t3} metin="MAY OFFSET PART OF" x={1540} y={700} />
      <H t={t} bas={K(1, "caffeine's")} bitis={t3} metin="CAFFEINE'S EFFECT" x={1540} y={780} />
      <Ikon t={t} bas={K(2, "still")} ad="soru" x={1540} y={500} boyut={130} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={K(2, "theory") - 0.15} satirlar={["STILL A THEORY"]} x={1540} y={650} boyut={90} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(2, "not a settled")} metin="not a settled fact" x={1540} y={730} hiza="orta" genislik={500} boyut={38} />
    </>
  );
};

export default S14;
