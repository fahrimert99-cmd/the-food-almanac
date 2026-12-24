// Sahne 1 — açılış: yaban mersini kâsesi, sağdaki boş kâğıtta başlık ve –26%.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "In large American") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        {/* görselin sert sağ kenarını kâğıda yumuşat */}
        <div style={{ position: "absolute", left: 1010, top: 0, width: 910, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 125px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "blueberries")} capa={[640, 400]} konum={[930, 150]} metin="BLUEBERRIES" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "skip fruit")} bitis={gecis} metin="SKIP FRUIT?" x={1510} y={420} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "blood sugar")} bitis={gecis} metin="FOR BLOOD SUGAR" x={1510} y={555} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "large American")} bitis={K(1, "blueberries") - 0.2} metin="LARGE US STUDIES" x={1510} y={460} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "blueberries")} metin="BLUEBERRIES" x={1510} y={300} boyut={108} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "26 percent")} vurgu="–26%" not="diabetes risk, per 3 servings a week" x={1510} y={400} genislik={520} boyut={170} />
      <Not t={t} bas={K(1, "linked with")} metin="A link in large US studies" x={1510} y={750} hiza="orta" genislik={600} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={gecis + 0.3} metin={s.meta.etiket} />}
    </>
  );
};

export default S01;
