// 2019 kılavuzu: kolajen önerilen tedaviler arasında yok.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, kagit, Not, RENK, SP, kameraYolu, kelimeZamani , pop, sol } from "../kutuphane";

// Kelimeyle gelen hap (x,y = merkez)
const SHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        {/* görselin kesik sağ kenarı kâğıda yumuşakça karışır */}
        <div style={{ position: "absolute", left: 870, top: 0, width: 1050, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 108px)` }} />
        <Etiket t={t} bas={K(1, "collagen")} capa={[810, 420]} konum={[860, 160]} metin="COLLAGEN" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "experts")} bitis={K(1, "doesn't") - 0.3} satirlar={["EXPERT", "ADVICE?"]} x={1450} y={300} boyut={110} hiza="orta" />
      <SHap t={t} bas={K(1, "2019 guideline")} x={1450} y={180} metin="2019 GUIDELINE" renk={RENK.altin} />
      <Not t={t} bas={K(1, "American College")} metin="American College of Rheumatology" x={1450} y={620} hiza="orta" boyut={34} agirlik={800} genislik={760} />
      <Not t={t} bas={K(1, "Arthritis Foundation")} metin="and the Arthritis Foundation" x={1450} y={672} hiza="orta" boyut={34} agirlik={800} genislik={760} />
      <BaslikBlok t={t} bas={K(1, "doesn't")} satirlar={s.meta.baslik!.satirlar} x={1450} y={340} boyut={120} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <SHap t={t} bas={K(1, "recommended")} x={1450} y={820} metin="RECOMMENDED TREATMENTS" renk={RENK.yesil} />
    </>
  );
};

export default S39;
