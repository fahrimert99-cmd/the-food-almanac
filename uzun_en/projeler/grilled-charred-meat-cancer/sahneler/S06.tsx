// Sahne 6 — HCA etin içinde oluşur: amino asit + şeker + kreatin + yüksek ısı.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTep = K(1, "react together");
  const p = eout(ilerle(t, tTep, 0.6));
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 45, 1790])}>
        <Etiket t={t} bas={K(0, "inside the meat")} capa={[700, 530]} konum={[960, 170]} metin="INSIDE THE MEAT" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "HCAs")} satirlar={s.meta.baslik!.satirlar} x={1860} y={190} boyut={88} hiza="sag" />
      <Not t={t} bas={K(0, "heterocyclic")} metin="heterocyclic amines" x={1860} y={350} hiza="sag" boyut={38} agirlik={800} />
      <Liste t={t} x={1390} y={440} aralik={84} boyut={36} isaret="sayi" genislik={480} ogeler={[
        { bas: K(1, "Amino acids"), metin: "AMINO ACIDS", renk: RENK.koyuYesil },
        { bas: K(1, "sugars"), metin: "SUGARS", renk: RENK.koyuYesil },
        { bas: K(1, "creatine"), metin: "CREATINE", renk: RENK.koyuYesil },
      ]} />
      <div style={{ position: "absolute", left: 1600, top: 690, transform: "translateX(-50%)", opacity: p, fontFamily: INTER, fontWeight: 800,
        fontSize: 64, lineHeight: 1, color: RENK.altin }}>↓</div>
      <VurguRozet t={t} bas={tTep + 0.3} vurgu="HCAs" x={1600} y={765} genislik={420} boyut={82} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "temperature")} metin="+ HIGH HEAT" x={1600} y={905} hiza="orta" genislik={420} boyut={32} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S06;
