// Sahne 17 — peynir ve tereyağı: LDL farkı, kimde görüldü, taşıyan yiyecek.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYuksek = K(1, "started with higher"), tSon = K(2, "food carrying");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [20, 40, 1780], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "cheese")} capa={[745, 480]} konum={[810, 300]} metin="CHEESE" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "butter")} capa={[390, 420]} konum={[330, 270]} metin="BUTTER" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={0.25} satirlar={["CHEESE", "VS BUTTER"]} x={1480} y={210} boyut={104} hiza="orta" bitis={tSon - 0.3} />
      <VurguRozet t={t} bas={K(0, "three percent")} vurgu="–3%" not="LDL, same saturated fat" x={1480} y={420} genislik={460} boyut={150}
        bitis={tSon - 0.3} />
      <Not t={t} bas={K(1, "mainly seen")} metin="Gap mainly seen in" x={1480} y={700} hiza="orta" genislik={620} bitis={tSon - 0.3} />
      <Not t={t} bas={tYuksek} metin="HIGHER STARTING LDL" x={1480} y={756} boyut={46} agirlik={800} renk={RENK.mercan} hiza="orta"
        genislik={700} bitis={tSon - 0.3} />
      <BaslikBlok t={t} bas={tSon} satirlar={["THE FOOD", "SEEMED", "TO MATTER"]} x={1460} y={330} boyut={120} hiza="orta"
        renkler={[RENK.lacivert, RENK.lacivert, RENK.koyuYesil]} />
      <Not t={t} bas={K(2, "especially")} metin="especially with more at stake" x={1460} y={730} boyut={38} hiza="orta" genislik={700} />
    </>
  );
};

export default S17;
