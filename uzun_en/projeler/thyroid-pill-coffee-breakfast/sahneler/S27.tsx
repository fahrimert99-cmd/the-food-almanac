// Sahne 27 — TSH 1,6 → 2,7 → 1,4 (gerçek sayılar), serbest hormon düşüşü.
import React from "react";
import { CubukGrafik, Kamera, Not, Panel, RENK, SP, VurguRozet, Baslik, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      <Panel a={eout(ilerle(t, 0.15, 0.6))} genislik={960} opak={0.96} />
      <Baslik t={t} bas={K(0, "TSH rose")} metin={b.satirlar[0]} x={1440} y={170} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "Average") + 0.2} metin="average TSH, with calcium carbonate" x={1440} y={240} boyut={30} hiza="orta" genislik={700} />
      <CubukGrafik t={t} bas={K(0, "1.6")} x={1090} y={420} w={710} h={300} maks={3} cubuklar={[
        { etiket: "BEFORE", deger: 1.6, metin: "1.6", renk: RENK.gri, bas: K(0, "1.6") - 0.1 },
        { etiket: "ON CALCIUM", deger: 2.7, metin: "2.7", renk: RENK.mercan, bas: K(0, "2.7") - 0.1 },
        { etiket: "STOPPED", deger: 1.4, metin: "1.4", renk: RENK.yesil, bas: K(1, "1.4") - 0.3 },
      ]} />
      <VurguRozet t={t} bas={K(0, "one in five")} bitis={K(2, "Their free") - 0.1} vurgu="1 IN 5" not="above the normal range" x={1440} y={800}
        boyut={72} genislik={460} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "free thyroid hormone")} vurgu="FREE T4 ↓" not="dipped during calcium months" x={1440} y={800}
        boyut={68} genislik={500} />
    </>
  );
};

export default S27;
