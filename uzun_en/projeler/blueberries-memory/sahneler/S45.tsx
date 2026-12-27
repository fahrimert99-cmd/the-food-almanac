// Sahne 45 — MIND diyeti denemesi: karşılaştırma diyetine net üstünlük yok.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Zamanlı hap (kütüphanedeki Hap statik); x,y = merkez
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [30, 40, 1790])}>
        <Etiket t={t} bas={K(0, "berries")} capa={[265, 615]} konum={[250, 910]} metin="BERRIES" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "MIND diet")} satirlar={s.meta.baslik!.satirlar} x={1460} y={210} boyut={112} hiza="orta" />
      <ZHap t={t} bas={K(0, "did not")} metin="MIND DIET" x={1220} y={500} renk={RENK.yesil} />
      <ZHap t={t} bas={K(0, "comparison diet")} metin="COMPARISON DIET" x={1660} y={500} renk={RENK.lacivert} />
      <ZHap t={t} bas={K(0, "clearly beat")} metin="NO CLEAR WIN" x={1440} y={600} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "three years")} vurgu="3" not="YEARS" x={1240} y={690} genislik={300} />
      <VurguRozet t={t} bas={K(0, "604")} vurgu="604" not="OLDER ADULTS" x={1640} y={690} genislik={340} />
    </>
  );
};

export default S45;
