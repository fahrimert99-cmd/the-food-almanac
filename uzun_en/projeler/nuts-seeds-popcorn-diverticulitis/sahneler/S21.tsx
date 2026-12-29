// Sahne 21 — dengede terazi: en çok yiyen ile en az yiyen kadınların riski aynı.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sayac, sol } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSayi = K(0, "1,531"), tVaka = K(0, "cases"), tDiv = K(0, "diverticulitis");
  const tKadin = K(1, "Women"), tCok = K(1, "most"), tKur = K(1, "peanuts");
  const tAyni = K(1, "same risk"), tAz = K(1, "least");
  const cik = tKadin - 0.15;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1910], [20, 12, 1830])}>
        <Etiket t={t} bas={tCok} capa={[420, 740]} konum={[300, 880]} metin="ATE THE MOST" renk={RENK.yesil} />
        <Etiket t={t} bas={tAz} capa={[1160, 750]} konum={[1160, 880]} metin="ATE THE LEAST" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: sol(t, cik) }}>
        <Not t={t} bas={K(0, "follow-up")} metin="DURING FOLLOW-UP" x={1630} y={280} hiza="orta" genislik={480} boyut={30} agirlik={800} renk={RENK.altin} />
        {t >= tSayi && <VurguRozet t={t} bas={tSayi} vurgu={Number(sayac(t, tSayi, 1531, 0.6)).toLocaleString("en-US")} x={1630} y={350} genislik={460} boyut={150} renk={RENK.lacivert} />}
        <Baslik t={t} bas={tVaka} metin="CASES" x={1630} y={630} boyut={100} hiza="orta" renk={RENK.lacivert} />
        <Not t={t} bas={tDiv} metin="of diverticulitis" x={1630} y={700} hiza="orta" genislik={480} boyut={34} />
      </div>
      {t > cik && (
        <>
          <BaslikBlok t={t} bas={tKur} satirlar={s.meta.baslik?.satirlar ?? ["NUTS AND", "SEEDS"]} x={1630} y={300} boyut={104} hiza="orta" />
          <VurguRozet t={t} bas={tAyni} vurgu="≈ SAME" x={1630} y={520} genislik={460} boyut={104} renk={RENK.yesil} />
          <Not t={t} bas={tAyni + 0.4 * eout(ilerle(t, tAyni, 0.1))} metin="no meaningful difference in risk" x={1630} y={720} hiza="orta" genislik={460} boyut={34} agirlik={800} />
        </>
      )}
    </>
  );
};

export default S21;
