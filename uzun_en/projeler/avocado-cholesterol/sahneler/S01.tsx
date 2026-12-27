// Sahne 1 — açılış: kesilmiş avokado solda, sağ sütunda başlık ve sonuç rozeti.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, Baslik, eout, ilerle, kameraYolu, kelimeZamani, pop, INTER } from "../kutuphane";

const CIPLER = [
  { ifade: "six-month", metin: "6 MONTHS", x: 1330 },
  { ifade: "one thousand", metin: "ABOUT 1,000 ADULTS", x: 1650 },
];

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAv = K(0, "avocado"), tLdl = K(1, "LDL"), t25 = K(1, "2.5");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1780])}>
        <Etiket t={t} bas={tAv} capa={[380, 420]} konum={[250, 180]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "an avocado")} satirlar={["1 AVOCADO", "A DAY"]} x={1500} y={190} boyut={112} hiza="orta" />
      <Baslik t={t} bas={K(0, "cholesterol")} metin="for your cholesterol?" x={1500} y={420} boyut={40} renk={RENK.gri}
        hiza="orta" font="inter" agirlik={700} />
      {CIPLER.map((c) => {
        const [sc, al] = pop(t, K(1, c.ifade), 0.5);
        return (
          <div key={c.metin} style={{ position: "absolute", left: c.x, top: 500, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
            background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 22px", fontFamily: INTER, fontWeight: 800,
            fontSize: 25, letterSpacing: 1, whiteSpace: "nowrap" }}>{c.metin}</div>
        );
      })}
      <Baslik t={t} bas={tLdl} metin="LDL FELL JUST" x={1500} y={625} boyut={62} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={t25} vurgu="–2.5" not="mg/dL more, versus usual diet" x={1500} y={675} genislik={480} boyut={130} />
      <KaynakEtiketi t={t} bas={K(1, "six-month")} metin={s.meta.etiket ?? ""} />
    </>
  );
};

export default S01;
