// Sahne 41 — küçük ve kısa deneme: 27 kişi, fonlayan konsey.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Zamanlı hap (kütüphanedeki Hap statik); x,y = merkez
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKisa = K(1, "too short");
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "blueberry council")} capa={[960, 290]} konum={[960, 120]} metin="PAID BY A BLUEBERRY COUNCIL" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "27 people")} vurgu="27" not="PEOPLE FINISHED" x={215} y={300} genislik={320} boyut={150} />
      <Baslik t={t} bas={tKisa} metin="TOO SHORT" x={1680} y={330} boyut={76} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(1, "too small")} metin="TOO SMALL" x={1680} y={440} boyut={76} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={K(1, "anyone")} ad="soru" x={230} y={650} boyut={120} zemin={RENK.lacivert} />
      <ZHap t={t} bas={K(1, "avoided dementia")} metin="DEMENTIA AVOIDED?" x={260} y={780} renk={RENK.lacivert} />
      <ZHap t={t} bas={K(1, "dementia")} metin="CANNOT TELL" x={1680} y={560} renk={RENK.mercan} />
    </>
  );
};

export default S41;
