// Sahne 43 — ilaçlar: bazı tansiyon ilaçları potasyumu yükseltebilir; doktora/eczacıya sor.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop,
  sol } from "../kutuphane";

const X = 1440;

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[2].bas - 0.35;
  const hap = (bas: number, metin: string, x: number, y: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={30} />
      </div>
    );
  };
  const tSor = K(2, "Ask");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1810])}>
        <Etiket t={t} bas={K(1, "blood pressure drugs")} capa={[330, 420]} konum={[360, 160]} metin="SOME BP DRUGS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "fruit")} capa={[790, 880]} konum={[1160, 890]} metin="FRUIT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "medicines")} metin={s.meta.baslik?.satirlar[0] ?? ""} x={X} y={215} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "medicines") + 0.18} metin={s.meta.baslik?.satirlar[1] ?? ""} x={X} y={320} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <AbsoluteFill style={{ opacity: sol(t, cikis) }}>
        {hap(K(1, "ACE inhibitors"), "ACE INHIBITORS", X - 150, 460, RENK.altin)}
        {hap(K(1, "ARBs"), "ARBs", X + 190, 460, RENK.altin)}
        <Baslik t={t} bas={K(1, "raise")} metin="↑ POTASSIUM" x={X} y={610} boyut={104} renk={RENK.mercan} hiza="orta" />
        <Not t={t} bas={K(1, "especially")} metin="especially with kidney disease" genislik={640} x={X} y={700} boyut={34} hiza="orta" />
      </AbsoluteFill>
      <Ikon ad="soru" t={t} bas={tSor} x={X} y={500} boyut={130} zemin={RENK.altin} />
      <Baslik t={t} bas={K(2, "your doctor")} metin="ASK YOUR DOCTOR" x={X} y={640} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "pharmacist")} metin="OR PHARMACIST" x={X} y={725} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(2, "amount")} metin="How much fruit makes sense for you?" genislik={700} x={X} y={800} boyut={32} hiza="orta" />
    </>
  );
};

export default S43;
