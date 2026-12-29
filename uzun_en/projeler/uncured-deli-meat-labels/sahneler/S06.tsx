// Sahne 6 — kereviz: nitrat + yararlı bakteri kültürü.
import React from "react";
import { Baslik, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sk, ak] = pop(t, K(1, "starter culture"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "Celery")} capa={[650, 620]} konum={[260, 440]} metin="CELERY" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "celery powder")} capa={[1240, 705]} konum={[1650, 780]} metin="CELERY POWDER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "juice")} capa={[1120, 480]} konum={[1420, 130]} metin="JUICE" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={K(0, "close chemical cousin")} metin="CLOSE COUSIN:" x={1640} y={255} boyut={46} renk={RENK.gri} hiza="orta" />
      <Baslik t={t} bas={K(0, "nitrate")} metin="NITRATE" x={1640} y={355} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1640, top: 540, transform: `translate(-50%, -50%) scale(${sk})`, opacity: ak }}>
        <Hap metin="+ STARTER CULTURE" renk={RENK.mercan} boyut={28} />
      </div>
    </>
  );
};

export default S06;
