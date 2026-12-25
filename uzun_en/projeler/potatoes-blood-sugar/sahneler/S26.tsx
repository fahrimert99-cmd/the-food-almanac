// Sahne 26 — Finlandiya çalışması: sade püre GI 108.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 60, 1760])}>
        <Etiket t={t} bas={K(0, "plain mashed potato")} capa={[790, 500]} konum={[330, 420]} metin="PLAIN MASH" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "11 healthy")} metin="11 healthy adults · Finland" x={56} y={130} boyut={32} agirlik={800} />
      <VurguRozet t={t} bas={K(0, "108")} vurgu="108" not="glycemic index" x={1640} y={130} genislik={360} boyut={140} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "very high")} vurgu="VERY HIGH" x={240} y={720} genislik={380} boyut={72} renk={RENK.mercan} />
    </>
  );
};

export default S26;
