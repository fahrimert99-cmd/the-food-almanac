// Sahne 19 — küçük denemeler birleştirilir (meta-analiz); 2024 derlemesi: 10 randomize deneme.
import React from "react";
import { Baslik, Etiket, Hap, INTER, KaynakEtiketi, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// ön kapağın üzerindeki nokta yerleri (10 deneme)
const YER = Array.from({ length: 10 }, (_, i) => [430 + (i % 5) * 120 + (i > 4 ? 40 : 0), 450 + Math.floor(i / 5) * 110]);

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTek = K(0, "Single small trials"), tHavuz = K(0, "pool them"), tMeta = K(1, "meta-analysis"), tOrt = K(1, "steadier average");
  const tInc = K(2, "One 2024"), tOn = K(2, "ten randomized"), tKilo = K(2, "excess weight");
  const pH = einout(ilerle(t, tHavuz, 0.9));
  const geri = einout(ilerle(t, tInc - 0.2, 0.6));
  const [sO, aO] = pop(t, tOrt, 0.5);
  const soluk = sol(t, tInc - 0.3);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {[[470, 500], [680, 400], [900, 560]].map(([x, y], i) => {
            const [sc, al] = pop(t, tTek + i * 0.35, 0.45);
            return <circle key={i} cx={x + (660 - x) * pH} cy={y + (500 - y) * pH} r={26 * sc} fill={RENK.mercan} opacity={al * soluk * (1 - 0.8 * eout(ilerle(t, tHavuz + 0.6, 0.4)))} />;
          })}
          <circle cx={660} cy={500} r={62 * sO} fill={RENK.yesil} stroke="#fff" strokeWidth={7} opacity={aO * soluk} />
          {YER.map(([x, y], i) => {
            const [sc, al] = pop(t, tOn + i * 0.11, 0.4);
            return <circle key={i} cx={x} cy={y} r={30 * sc} fill={RENK.yesil} stroke="#fff" strokeWidth={5} opacity={al * geri} />;
          })}
        </svg>
        <Etiket t={t} bas={tInc + 0.9} capa={[1640, 560]} konum={[1770, 260]} metin="CHIA" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tHavuz} bitis={tInc - 0.3} metin="POOL THE TRIALS" x={660} y={175} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 660, top: 700, transform: "translateX(-50%)", opacity: eout(ilerle(t, tMeta, 0.4)) * soluk }}>
        <Hap metin="META-ANALYSIS: STEADIER AVERAGE" renk={RENK.yesil} boyut={28} />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} bas={tInc} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tOn} metin="10 RANDOMIZED TRIALS" x={660} y={175} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 620, top: 710, transform: "translateX(-50%)", opacity: eout(ilerle(t, tKilo, 0.4)),
        fontFamily: INTER, whiteSpace: "nowrap" }}>
        <Hap metin="ADULTS WITH EXCESS WEIGHT" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S19;
