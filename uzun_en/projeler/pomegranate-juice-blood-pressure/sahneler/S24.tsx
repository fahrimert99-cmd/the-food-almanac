// Sahne 24 — serumda ACE etkinliği ve aynı enzime etki eden ilaçlar.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "ACE activity")} capa={[535, 450]} konum={[270, 330]} metin="SERUM ACE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "medicines")} capa={[1575, 912]} konum={[1650, 760]} metin="BP MEDICINES" renk={RENK.lacivert} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "36")} vurgu="–36%" not="about · ACE activity" x={1500} y={190} bitis={K(1, "Many")} />
      <Baslik t={t} bas={K(1, "ACE inhibitors")} metin="ACE INHIBITORS" x={1550} y={250} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "same enzyme")} metin="SAME ENZYME" x={1550} y={355} boyut={64} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S24;
