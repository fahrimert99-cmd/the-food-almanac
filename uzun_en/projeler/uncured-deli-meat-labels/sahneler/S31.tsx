// Sahne 31 — günlük sodyum sınırı: solda tuz kavanozu, sağda 2,300 ve 1,500 mg.
import React from "react";
import { BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(0, "especially"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [16, 36, 1820])}>
        <Etiket t={t} bas={K(0, "sodium")} capa={[470, 700]} konum={[250, 250]} metin="SALT" renk={RENK.altin} />
      </Kamera>
      {/* görselin sağındaki sert kenarı yumuşat */}
      <div style={{ position: "absolute", left: 790, top: 0, bottom: 0, right: 0,
        background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 210px, ${kagit(1)} 100%)` }} />
      <KaynakEtiketi t={t} bas={K(0, "American Heart")} metin="American Heart Association" />
      <BaslikBlok t={t} bas={0.3} satirlar={[b.satirlar.join(" ")]} x={1420} y={180} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "2,300")} vurgu="2,300" not="milligrams, no more than" x={1200} y={340} genislik={420} boyut={128} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "1,500")} vurgu={b.vurgu!} not={b.not} x={1660} y={340} genislik={420} boyut={128} renk={RENK.yesil} />
      <div style={{ position: "absolute", left: 1430, top: 640, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "14px 34px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>ESPECIALLY: HIGH BLOOD PRESSURE</div>
    </>
  );
};

export default S31;
