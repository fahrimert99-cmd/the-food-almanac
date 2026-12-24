// Sahne 37 — 1977 çalışması: aynı elma karbonhidratı üç biçimde; sağda başlık, altta üç etiket.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "ten healthy"), metin: "10 HEALTHY ADULTS", y: 460 },
    { bas: K(0, "same amount"), metin: "SAME APPLE CARBS", y: 550 },
  ];
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(0, "whole apples")} capa={[380, 730]} konum={[300, 895]} metin="WHOLE APPLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "apple purée")} capa={[865, 730]} konum={[840, 895]} metin="APPLE PURÉE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "juice")} capa={[1195, 740]} konum={[1220, 895]} metin="JUICE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "fiber removed")} capa={[1260, 560]} konum={[1530, 700]} metin="FIBER REMOVED" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "three ways") - 0.3} satirlar={s.meta.baslik!.satirlar} x={1620} y={200} boyut={88} hiza="orta" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 1620, top: h.y - 80, opacity: al, transform: `translateX(-50%) scale(${sc})`,
            whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "12px 30px",
            fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep }}>{h.metin}</div>
        );
      })}
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "1977")} />
    </>
  );
};

export default S37;
