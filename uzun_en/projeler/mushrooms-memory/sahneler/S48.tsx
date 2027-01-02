// Sahne 48 — sıradan market mantarı yeter.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "so you do not");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "white button")} capa={[830, 800]} konum={[300, 880]} metin="WHITE BUTTON" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "canned")} capa={[1420, 680]} konum={[1680, 860]} metin="CANNED" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "ordinary")} bitis={son - 0.15} metin="GROCERY MUSHROOMS COUNT" x={1240} y={150} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={son} metin="NOTHING EXOTIC NEEDED" x={1240} y={150} boyut={74} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S48;
