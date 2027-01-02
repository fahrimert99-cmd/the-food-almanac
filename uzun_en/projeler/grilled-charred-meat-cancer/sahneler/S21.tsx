// Sahne 21 — büyüteç: küçük sinyal; kırmızı et -> kalın bağırsağın ilk kısmı, daha fazla çalışma gerekli.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, Not, RENK, SP, Hap, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYazar = K(2, "authors"), tDaha = K(2, "further study");
  const [sc, al] = pop(t, K(1, "slightly more"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [100, 40, 1760])}>
        <Etiket t={t} bas={K(1, "red meat")} capa={[800, 640]} konum={[350, 760]} metin="RED MEAT" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(1, "One of these chemicals")} capa={[1020, 480]} konum={[310, 530]} metin="ONE CHEMICAL" renk={RENK.altin} boyut={28} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "smaller signals")} satirlar={["SMALLER", "SIGNALS"]} x={60} y={190} boyut={92} />
      <div style={{ position: "absolute", left: 1600, top: 120, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="SLIGHTLY MORE CANCER" renk={RENK.mercan} boyut={26} />
      </div>
      <Not t={t} bas={K(1, "first part")} metin="first part of the colon" x={1600} y={200} hiza="orta" boyut={34} genislik={560} />
      <Ikon t={t} bas={tYazar} ad="soru" x={1390} y={875} zemin={RENK.altin} boyut={96} />
      <BaslikBlok t={t} bas={tDaha - 0.05} satirlar={["NEEDS", "MORE STUDY"]} x={1860} y={820} boyut={76} hiza="sag" />
    </>
  );
};

export default S21;
