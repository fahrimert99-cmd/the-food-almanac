// Sahne 13 — görüşme, testler, uzman kararı.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUz = K(1, "Specialists");
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 25, 1800])}>
        <Etiket t={t} bas={K(0, "interviews")} capa={[420, 470]} konum={[230, 300]} metin="INTERVIEWS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "two hours")} capa={[1180, 300]} konum={[1500, 280]} metin="ABOUT 2 HOURS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "memory and")} capa={[800, 420]} konum={[690, 260]} metin="MEMORY + THINKING TESTS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={tUz} metin="SPECIALISTS AGREED ON" x={960} y={55} boyut={42} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "mild")} metin="MILD COGNITIVE IMPAIRMENT" x={960} y={122} boyut={68} hiza="orta" renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bitis={tUz - 0.1} />}
    </>
  );
};

export default S13;
