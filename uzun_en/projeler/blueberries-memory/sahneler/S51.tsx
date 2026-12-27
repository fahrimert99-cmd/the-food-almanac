// Sahne 51 — dondurulmuş yaban mersini. Pencere çerçevenin içinde: sağ alttaki imza dışarıda.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [110, 58, 1690], [160, 90, 1610])}>
        <Etiket t={t} bas={K(0, "frozen blueberries")} capa={[1000, 610]} konum={[380, 560]} metin="FROZEN BLUEBERRIES" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "fine choice")} satirlar={["A FINE", "CHOICE"]} x={70} y={190} boyut={94} />
      <VurguRozet t={t} bas={K(1, "three months")} vurgu="3 MONTHS" not="in the freezer · lab study" x={1620} y={190}
        genislik={440} boyut={88} />
      <VurguRozet t={t} bas={K(1, "no significant")} vurgu="NO SIGNIFICANT LOSS" not="of anthocyanins" x={1450} y={815}
        genislik={760} boyut={66} renk={RENK.koyuYesil} />
    </>
  );
};

export default S51;
