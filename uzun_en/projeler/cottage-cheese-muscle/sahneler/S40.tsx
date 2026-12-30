// Sahne 40 — aranacak ifade: low sodium, en çok 140 mg
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "phrase to look for")} metin="LOOK FOR THIS PHRASE" x={1480} y={160} hiza="orta" genislik={760} boyut={32} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={K(0, "low sodium")} metin={s.meta.baslik!.satirlar[0]} x={1480} y={290} boyut={136} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "FDA rules")} metin="By FDA rules" x={1480} y={400} hiza="orta" genislik={700} boyut={36} />
      <VurguRozet t={t} bas={K(1, "140 milligrams")} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1480} y={480} genislik={520} boyut={150} renk={RENK.yesil} />
      <Not t={t} bas={K(1, "standard serving")} metin="standard serving" x={1480} y={730} hiza="orta" genislik={700} boyut={30} renk={RENK.gri} />
      <Not t={t} bas={K(1, "far less")} metin="Far less than most regular tubs" x={1480} y={820} hiza="orta" genislik={760} boyut={38} agirlik={800} />
    </>
  );
};

export default S40;
