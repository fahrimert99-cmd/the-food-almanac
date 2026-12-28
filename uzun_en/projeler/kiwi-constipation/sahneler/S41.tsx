// Sahne 41 — boş kart yığınları ve kivi: önceki derleme, umut verici ama küçük.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(1, "Promising") - 0.35;
  const b2 = K(2, "Low certainty") - 0.35;
  const b3 = K(3, "better research") - 0.35;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [90, 70, 1740])}>
        <Etiket t={t} bas={K(1, "studies are few")} bitis={b2} capa={[500, 500]} konum={[360, 320]} metin="FEW STUDIES" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "small")} bitis={b2} capa={[1400, 500]} konum={[1560, 320]} metin="SMALL" renk={RENK.altin} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "seven trials")} bitis={b1} vurgu="7" not="trials" x={720} y={150} genislik={320} boyut={130} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "399")} bitis={b1} vurgu="399" not="adults" x={1200} y={150} genislik={320} boyut={130} />
      <Baslik t={t} bas={K(1, "Promising")} bitis={b2} metin="PROMISING" x={960} y={175} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "Low certainty")} bitis={b3} metin="LOW CERTAINTY" x={960} y={170} boyut={112} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "does not mean")} bitis={b3} metin="IS NOT FAILURE" x={960} y={300} boyut={96} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(3, "better research")} metin="BETTER RESEARCH" x={960} y={180} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(3, "could change")} metin="could change the answer" x={960} y={265} hiza="orta" genislik={900} boyut={46} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S41;
