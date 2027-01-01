import React from "react";
import { Baslik, CubukGrafik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const c1 = c[1].bas;
  const bitis = c1 - 0.25;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "protein", )} bitis={bitis} capa={[520, 260]} konum={[840, 160]} metin="PROTEIN" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "PROT-AGE")} metin="PROT-AGE" x={1420} y={200} boyut={112} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "over 65")} metin="expert group · people over 65" x={1420} y={275} boyut={36} hiza="orta" genislik={760} />
      <div style={{ opacity: sol(t, bitis) }}>
        <VurguRozet t={t} bas={K(0, "1 to")} vurgu={b.vurgu!} not={b.not} x={1420} y={390} genislik={640} boyut={140} />
        <Baslik t={t} bas={K(0, "per kilogram")} metin={b.satirlar[0]} x={1420} y={700} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
        <Not t={t} bas={K(0, "body weight")} metin="of body weight, each day" x={1420} y={765} boyut={36} hiza="orta" genislik={700} />
      </div>
      {t > c1 - 0.3 && (
        <CubukGrafik t={t} bas={c1} x={1060} y={480} w={720} h={330} maks={1.7} birimEtiketi="grams per kg, per day"
          cubuklar={[
            { etiket: "OVER 65", deger: 1.2, metin: "1.0–1.2", renk: RENK.koyuYesil, bas: c1 },
            { etiket: "ADULTS", deger: 0.8, metin: "0.8", renk: RENK.lacivert, bas: K(1, "general adult") },
          ]} />
      )}
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S07;
