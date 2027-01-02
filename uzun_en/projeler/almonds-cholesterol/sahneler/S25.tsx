// Sahne 25 — metabolik sendrom denemesi: badem ve kraker tabakları.
import React from "react";
import { Baslik, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const RISKLER = [
  { ifade: "larger waist", metin: "LARGER WAIST" },
  { ifade: "higher blood pressure", metin: "HIGHER BLOOD PRESSURE" },
  { ifade: "higher blood sugar", metin: "HIGHER BLOOD SUGAR" },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.25;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "38 adults")} bitis={c[1].bas - 0.25} capa={[1325, 430]} konum={[1325, 285]} metin="38 ADULTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "two ounces")} bitis={son} capa={[1370, 690]} konum={[1370, 885]} metin="2 OZ DRY ROASTED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "39 people")} bitis={c[1].bas - 0.25} capa={[575, 420]} konum={[575, 260]} metin="39 PEOPLE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "crackers")} bitis={son} capa={[560, 690]} konum={[560, 885]} metin="CRACKERS" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(1, "After 12 weeks")} bitis={son} metin="AFTER 12 WEEKS" x={960} y={115} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "LDL")} bitis={son} metin="LDL LOWER WITH ALMONDS" x={960} y={200} boyut={56} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "Metabolic syndrome")} metin="METABOLIC SYNDROME" x={960} y={145} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", gap: 28 }}>
        {RISKLER.map((r) => {
          const [sc, al] = pop(t, K(2, r.ifade), 0.5);
          return <div key={r.metin} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={r.metin} renk={RENK.mercan} boyut={30} /></div>;
        })}
      </div>
    </>
  );
};

export default S25;
