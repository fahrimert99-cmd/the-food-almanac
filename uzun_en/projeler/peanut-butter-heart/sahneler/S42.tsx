// Sahne 42 — hidrojene yağ ve 2001 trans yağ testi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tHid = K(0, "hydrogenated oil"), tAyr = K(0, "separating"), tTest = K(1, "2001 government test");
  const tMarka = K(1, "11 brands"), tYok = K(1, "no detectable"), tTrans = K(1, "trans fat");
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        {/* görselin sağdaki kâğıt dikişi ve kesik masa çizgisi kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 1130, top: 0, width: 790, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 120px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={tHid} capa={[900, 640]} konum={[900, 180]} metin="STAYS MIXED" renk={RENK.lacivert} />
        <Etiket t={t} bas={tAyr} capa={[400, 350]} konum={[400, 180]} metin="OIL ON TOP" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={tHid} satirlar={b.satirlar} x={1500} y={250} boyut={130} hiza="orta" />
      <Not t={t} bas={tMarka} metin="11 BRANDS TESTED" x={1500} y={355} hiza="orta" genislik={600} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={tYok} vurgu={b.vurgu!} x={1500} y={440} genislik={520} boyut={170} renk={RENK.yesil} />
      <Not t={t} bas={tTrans} metin={b.not!} x={1500} y={700} hiza="orta" genislik={700} boyut={34} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tTest} />}
    </>
  );
};

export default S42;
