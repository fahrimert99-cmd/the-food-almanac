// Sahne 1 — açılış: kase + kalp; sağda başlık ve havuz sonucu.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(0, "12 pooled"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "cholesterol")} capa={[900, 795]} konum={[1110, 880]} metin="CHOLESTEROL" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "pistachios")} metin={b.satirlar[0]} x={1470} y={250} boyut={124} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "LDL")} metin={b.satirlar[1]} x={1470} y={392} boyut={124} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1470, top: 515, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="12 POOLED TRIALS" renk={RENK.altin} boyut={32} />
      </div>
      <VurguRozet t={t} bas={K(0, "about 4")} vurgu={b.vurgu!} not={b.not} x={1470} y={625} boyut={128} genislik={440} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "across")} />}
    </>
  );
};

export default S01;
