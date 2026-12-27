// Sahne 40: kullanmadan önce doktorla konuşun; ilacı kendiniz değiştirmeyin.
import React from "react";
import { Baslik, INTER, Ikon, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.3;
  const a = eout(ilerle(t, K(0, "before using"), 0.5)) * sol(t, cikis);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 12, 1840])} />
      <KaynakEtiketi t={t} bas={K(0, "National")} metin="National Library of Medicine" />
      <Baslik t={t} bas={K(0, "talk with")} bitis={cikis} metin="TALK WITH YOUR DOCTOR" x={960} y={145} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 700,
        fontSize: 34, color: RENK.lacivert }}>before using potassium salt substitutes</div>
      <Ikon t={t} bas={K(1, "not stop")} ad="uyari" x={540} y={180} zemin={RENK.mercan} boyut={100} />
      <Baslik t={t} bas={K(1, "not stop")} metin="DON'T STOP OR CHANGE" x={960} y={100} boyut={72} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(1, "on your own")} metin="MEDICINE ON YOUR OWN" x={960} y={182} boyut={56} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S;
