// Sahne 10 — üç çalışma, yaklaşık 187.000 kişi, meyveler tek tek.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Liste, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tTek = c[1].bas - 0.2;
  const tUc = K(0, "three");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <Etiket t={t} bas={K(1, "fruits")} capa={[1270, 610]} konum={[1330, 390]} metin="FRUIT BY FRUIT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "what they ate")} bitis={tTek} capa={[470, 560]} konum={[1040, 430]} metin="WHAT THEY ATE" renk={RENK.altin} />
      </Kamera>
      {/* sağ üst boş kâğıt: sayılar */}
      <Baslik t={t} bas={tUc} bitis={tTek} metin="3 US STUDIES" x={1810} y={190} boyut={96} hiza="sag" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "nurses")} bitis={tTek} metin="NURSES + HEALTH PROFESSIONALS" x={1810} y={275} boyut={26} hiza="sag"
        renk={RENK.lacivert} font="inter" aralik={2} />
      <VurguRozet t={t} bas={K(0, "187,000")} bitis={tTek} vurgu="≈187,000" not="people, followed over many years" x={1560} y={330} genislik={500} />
      {/* ikinci cümle: tek tek mi, hepsi birden mi */}
      <Liste t={t} x={1100} y={120} aralik={104} boyut={40} genislik={720} isaret="onay"
        ogeler={[{ bas: K(1, "one by one"), metin: "ONE BY ONE", renk: RENK.yesil }]} />
      <Liste t={t} x={1100} y={224} boyut={40} genislik={720} isaret="carpi"
        ogeler={[{ bas: K(1, "lumping them"), metin: "ALL LUMPED TOGETHER", renk: RENK.mercan }]} />
    </>
  );
};

export default S10;
