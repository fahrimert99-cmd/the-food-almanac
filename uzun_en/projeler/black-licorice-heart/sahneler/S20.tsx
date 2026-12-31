// Sahne 20 — İsveç çalışması: 100 mg, "muhtemelen güvenli" sayılan miktar
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSw = K(0, "Linköping"), t100 = K(0, "100 milligram"), tUz = K(0, "European"), tSafe = K(0, "probably safe");
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])}>
        <Etiket t={t} bas={t100} capa={[600, 553]} konum={[230, 420]} metin="LICORICE" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, tSw - 0.4, 0.6))} genislik={700} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tSw} metin="SWEDEN · 2024" x={1580} y={200} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={tSw + 0.3} metin="Linköping University" x={1580} y={260} hiza="orta" />
      <VurguRozet t={t} bas={t100} vurgu="100 mg" not="the amount tested" x={1580} y={360} genislik={440} boyut={120} />
      <Not t={t} bas={tUz} metin="European and world health experts:" x={1580} y={595} hiza="orta" boyut={28} />
      <Baslik t={t} bas={tSafe} metin="PROBABLY SAFE" x={1580} y={740} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={tSafe + 0.4} metin="for most people" x={1580} y={800} hiza="orta" />
    </>
  );
};

export default S20;
