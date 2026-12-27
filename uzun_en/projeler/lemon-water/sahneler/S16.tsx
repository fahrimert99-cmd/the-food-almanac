// Sahne 16: kilo sorusu ve çalışma düzeni
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, Hap, pop, sol } from "../kutuphane";

// Konumlu, yaylanarak gelen hap
const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKilo = K(0, "weight"), tDeneme = K(1, "One trial"), tSayi = K(2, "48"), tFazla = K(2, "overweight");
  const tPlan = K(2, "reduced calorie"), tHafta = K(2, "12 weeks");
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 0, 1840])}>
        <Etiket t={t} bas={tPlan} capa={[470, 780]} konum={[270, 690]} metin="REDUCED CALORIES" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tKilo} metin="WEIGHT?" x={1710} y={190} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Cip t={t} bas={tDeneme} x={1710} y={310} metin="ONE TRIAL" />
      <VurguRozet t={t} bas={tSayi} vurgu="48" not="adults, aged 55–75" x={1710} y={380} genislik={340} />
      <Cip t={t} bas={tFazla} x={1710} y={600} metin="OVERWEIGHT" renk={RENK.lacivert} boyut={26} />
      <Cip t={t} bas={K(2, "obesity")} x={1710} y={668} metin="OR OBESITY" renk={RENK.lacivert} boyut={26} />
      <VurguRozet t={t} bas={tHafta} vurgu="12" not="weeks on the plan" x={1710} y={730} genislik={340} renk={RENK.koyuYesil} />
    </>
  );
};

export default S16;
