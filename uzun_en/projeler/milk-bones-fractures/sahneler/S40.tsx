// Sahne 40 — LDL için az yağlı süt ürünü; sade yoğurtta ek şeker yok.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, KaynakEtiketi, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(0, "LDL")} capa={[800, 260]} konum={[1100, 190]} metin="WATCHING LDL?" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "Plain yogurt")} capa={[1020, 540]} konum={[1140, 900]} metin="PLAIN YOGURT" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "fat-free")} satirlar={s.meta.baslik?.satirlar ?? []} x={1600} y={300} boyut={128} hiza="orta" />
      <Liste t={t} x={1370} y={560} boyut={36} aralik={90} isaret="onay" genislik={520} ogeler={[
        { bas: K(0, "fat-free"), metin: "FAT-FREE DAIRY" },
        { bas: K(0, "low-fat"), metin: "LOW-FAT DAIRY" },
        { bas: K(1, "skip"), metin: "NO ADDED SUGAR" },
      ]} />
      <KaynakEtiketi t={t} metin="American Heart Association" bas={K(0, "American")} />
    </>
  );
};

export default S40;
