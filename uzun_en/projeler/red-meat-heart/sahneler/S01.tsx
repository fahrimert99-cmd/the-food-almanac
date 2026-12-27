// Sahne 1 — açılış: tabak, +%42 (işlenmiş et) ve taze ette net bağ yok.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHarvard = K(1, "Harvard");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(1, "hot dog's")} capa={[1240, 300]} konum={[1150, 105]} metin="PROCESSED MEAT" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(2, "Fresh meat")} capa={[760, 700]} konum={[330, 880]} metin="FRESH MEAT" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(2, "no clear")} capa={[900, 720]} konum={[1020, 900]} metin="NO CLEAR LINK" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "red meat") - 0.15} bitis={tHarvard - 0.3} metin="RED MEAT, MOST DAYS?" x={960} y={105} boyut={92}
        renk={RENK.lacivert} hiza="orta" />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={tHarvard} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(1, "42")} vurgu="+42%" not="higher heart disease risk per daily hot dog's worth" x={1665} y={112}
        genislik={420} renk={RENK.mercan} />
    </>
  );
};

export default S01;
