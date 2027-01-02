// Sahne 11 — ne sıklıkla, hangi mantarlar.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSik = K(0, "how often"), tAlti = K(0, "six common");
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "golden")} capa={[305, 475]} konum={[250, 325]} metin="GOLDEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "oyster")} capa={[625, 515]} konum={[590, 390]} metin="OYSTER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "shiitake")} capa={[1020, 470]} konum={[960, 325]} metin="SHIITAKE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "white button")} capa={[1298, 515]} konum={[1330, 390]} metin="WHITE BUTTON" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "dried")} capa={[1635, 510]} konum={[1630, 325]} metin="DRIED + CANNED" renk={RENK.koyuYesil} />
      </Kamera>
      {m(t, K(0, "older Chinese"), tSik, "OLDER CHINESE ADULTS", RENK.lacivert)}
      {m(t, tSik, tAlti, "HOW OFTEN?", RENK.lacivert)}
      {m(t, tAlti, 1e9, "SIX COMMON KINDS", RENK.koyuYesil)}
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

const m = (t: number, bas: number, bitis: number, metin: string, renk: string) => (
  <Baslik t={t} bas={bas} bitis={bitis - 0.05} metin={metin} x={960} y={175} boyut={90} hiza="orta" renk={renk} />
);

export default S11;
