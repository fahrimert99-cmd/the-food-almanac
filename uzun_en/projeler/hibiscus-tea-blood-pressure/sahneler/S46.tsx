// Sahne 46: BÖLÜM 8 kartı (nasıl denenir).
import React from "react";
import { BaslikBlok, Baslik, BolumKarti, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(0, "pharmacist"), 0.4)) * sol(t, 1e9);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/47", kirp: [30, 130, 850, 745] },
        { gorsel: "tam/50", kirp: [400, 270, 1200, 870] },
        { gorsel: "tam/51", kirp: [300, 0, 1500, 900] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", opacity: a }}>
        <Hap metin="CHECK WITH YOUR PHARMACIST FIRST" renk={RENK.yesil} boyut={30} />
      </div>
    </>
  );
};

export default S46;
