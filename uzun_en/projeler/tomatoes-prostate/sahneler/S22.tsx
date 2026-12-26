// Sahne 22 — büyük Amerikan önleme denemesi: saklanan örneklerde likopen, genel bağlantı yok.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, Ikon, eout, ilerle, kameraYolu, kelimeZamani, Baslik } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSonuc = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [40, 50, 1760])}>
        <Etiket t={t} bas={K(0, "lycopene")} capa={[545, 710]} konum={[900, 870]} metin="LYCOPENE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "stored samples")} capa={[610, 200]} konum={[960, 240]} metin="STORED SAMPLES" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(0, "3,400")} vurgu="≈ 3,400" not="men · large US prevention trial" x={1480} y={170} genislik={560} boyut={118} />
      <BaslikBlok t={t} bas={K(1, "no overall")} satirlar={["NO OVERALL", "LINK"]} x={1480} y={480} boyut={110} hiza="orta" />
      <div style={{ position: "absolute", left: 1480, top: 690, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "prostate cancer"), 0.5)),
        fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap" }}>with prostate cancer</div>
      <Ikon t={t} bas={K(2, "did not support")} ad="carpi" x={1190} y={830} boyut={84} zemin={RENK.mercan} />
      <Baslik t={t} bas={tSonuc} metin="AUTHORS’ CONCLUSION:" x={1250} y={800} boyut={40} renk={RENK.altin} />
      <Baslik t={t} bas={K(2, "did not support")} metin="NO ROLE IN PREVENTION" x={1250} y={864} boyut={48} renk={RENK.lacivert} />
    </>
  );
};

export default S22;
