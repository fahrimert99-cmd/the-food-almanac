// Sahne 17: öğün öncesi su ve sonuç
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, Hap, Not, pop, sol } from "../kutuphane";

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

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  const tYari = K(0, "Half of them"), tBardak = K(0, "two cups"), tOnce = K(0, "before each meal");
  const tKilo = K(1, "four and a half"), tAz = K(1, "ate a bit less"), tTest = K(1, "test meal");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1840])}>
        {/* sağdaki boş alanda görsel dikişini kâğıtla ört */}
        <div style={{ position: "absolute", left: 1075, top: 0, width: 845, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 8%, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={tBardak} capa={[570, 420]} konum={[210, 320]} metin="ABOUT 2 CUPS" renk={RENK.altin} />
        <Etiket t={t} bas={tOnce} capa={[840, 700]} konum={[1010, 460]} metin="BEFORE EACH MEAL" renk={RENK.yesil} />
      </Kamera>
      <Cip t={t} bas={tYari} bitis={tKilo - 0.2} x={1540} y={170} metin="HALF THE GROUP" renk={RENK.yesil} boyut={32} />
      {b && <BaslikBlok t={t} bas={tOnce} satirlar={b.satirlar} x={1540} y={320} boyut={104} hiza="orta" />}
      {b?.vurgu && <VurguRozet t={t} bas={tKilo} vurgu={b.vurgu} not={b.not} x={1540} y={520} genislik={460} boyut={120} />}
      <Cip t={t} bas={tAz} x={1540} y={790} metin="ATE A BIT LESS" renk={RENK.koyuYesil} boyut={32} />
      <Not t={t} bas={tTest} metin="at a test meal, early in the study" x={1540} y={838} hiza="orta" genislik={600} boyut={28} />
    </>
  );
};

export default S17;
