import React from "react";
import { Baslik, GorselKart, KaynakEtiketi, Not, Ortu, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

// Sahne 20 — 24 saatlik büyük tansiyon ortalaması. Görselde tansiyon aleti yerine şırınga benzeri nesne var:
// görsel tamamen örtülür, yalnızca yaban mersini kasesi kartta kullanılır.
const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGun = K(0, "a full day");
  const pGun = eout(ilerle(t, tGun, 1.4));
  const aH = eout(ilerle(t, tGun - 0.2, 0.5));
  const cx = 960, cy = 500, r = 230, cevre = 2 * Math.PI * r;
  return (
    <>
      <Ortu a={1} />
      <GorselKart t={t} bas={0.15} gorsel="tam/20" kirp={[1045, 290, 1625, 725]} x={320} y={500} w={440} h={330} aci={-3} />
      <Baslik t={t} bas={K(0, "upper blood pressure")} metin="UPPER BLOOD PRESSURE" x={960} y={170} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aH}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={RENK.murekkep} strokeOpacity={0.12} strokeWidth={34} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={RENK.altin} strokeWidth={34} strokeDasharray={cevre}
            strokeDashoffset={cevre * (1 - pGun)} transform={`rotate(-90 ${cx} ${cy})`} />
        </g>
      </svg>
      <Not t={t} bas={tGun} metin="24-HOUR AVERAGE" x={960} y={478} boyut={34} hiza="orta" agirlik={800} />
      <Not t={t} bas={K(0, "night")} metin="day and night" x={960} y={532} boyut={30} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "3 and a half")} vurgu="≈ 3.5" not="points lower" x={1580} y={380} boyut={130} genislik={420} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "than with placebo")} metin="than with placebo" x={1580} y={640} boyut={38} hiza="orta" agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S20;
