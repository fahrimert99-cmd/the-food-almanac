// Sahne 23 — Perth denemesi: kimler katıldı, iki hafta kafeinsiz.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const grup = K(1, "Some had");
  const ara = K(2, "two weeks");
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1800])}>
        <Etiket t={t} bas={K(2, "without caffeine")} capa={[980, 650]} konum={[1480, 860]} metin="NO CAFFEINE" renk={RENK.mercan} boyut={34} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "Perth")} metin="PERTH, AUSTRALIA" x={1820} y={180} boyut={82} renk={RENK.lacivert} hiza="sag" />
      <VurguRozet t={t} bas={K(0, "48")} bitis={ara - 0.3} vurgu="48" not="older men and women" x={390} y={190} genislik={420} />
      <VurguRozet t={t} bas={K(0, "average age")} bitis={grup - 0.2} vurgu="72" not="average age" x={390} y={430} genislik={420} renk={RENK.koyuYesil} />
      {[
        { bas: K(1, "high blood pressure"), metin: "SOME: HIGH BP", renk: RENK.mercan, y: 450 },
        { bas: K(1, "some did not"), metin: "SOME: NOT", renk: RENK.yesil, y: 540 },
      ].map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 390, top: h.y, transform: `translateX(-50%) scale(${sc})`, opacity: al * sol(t, ara - 0.3) }}>
            <Hap metin={h.metin} renk={h.renk} boyut={34} />
          </div>
        );
      })}
      <VurguRozet t={t} bas={ara} vurgu="2 WEEKS" not="everyone, first" x={390} y={230} genislik={420} renk={RENK.koyuYesil} />
    </>
  );
};

export default S23;
