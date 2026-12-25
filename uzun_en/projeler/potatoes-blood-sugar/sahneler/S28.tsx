// Sahne 28 — Ma 2009: tip 2 diyabette whey proteini, püreden sonraki yükselişi azalttı.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOnce = K(1, "30 minutes");
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [70, 75, 1770])}>
        <Etiket t={t} bas={K(1, "whey protein")} capa={[800, 820]} konum={[360, 900]} metin="WHEY PROTEIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "mashed potato")} capa={[1300, 640]} konum={[1620, 460]} metin="MASHED POTATO" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "type 2 diabetes")} metin="TYPE 2 DIABETES" x={1860} y={170} boyut={76} hiza="sag" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "eight people")} metin="8 people" x={1860} y={230} boyut={38} hiza="sag" agirlik={800} />
      <Not t={t} bas={K(1, "lowered")} metin="lower glucose rise ↓" x={1860} y={290} boyut={38} hiza="sag" renk={RENK.koyuYesil} agirlik={800} />
      <Not t={t} bas={tOnce} metin="✓ 30 minutes before" x={90} y={170} boyut={40} agirlik={800} />
      <Not t={t} bas={K(1, "mixed in")} metin="✓ or mixed in" x={90} y={235} boyut={40} agirlik={800} />
    </>
  );
};

export default S28;
