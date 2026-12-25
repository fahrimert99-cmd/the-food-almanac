// Sahne 51 — ilaçlar: kalsiyum, siprofloksasin, levotiroksin.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; ad: string; metin: string; renk: string; ikon: "carpi" | "saat" }> = ({
  t, bas, y, ad, metin, renk, ikon,
}) => {
  const p = eout(ilerle(t, bas, 0.5));
  if (p <= 0) return null;
  return (
    <>
      <div style={{ position: "absolute", left: 1150, top: y, width: 700, height: 190, opacity: p, transform: `translateX(${(1 - p) * 40}px)`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.16)",
        padding: "26px 24px 0 150px", boxSizing: "border-box", fontFamily: INTER }}>
        <div style={{ fontWeight: 800, fontSize: 36, color: renk, letterSpacing: 1 }}>{ad}</div>
        <div style={{ fontWeight: 800, fontSize: 28, lineHeight: 1.3, color: RENK.lacivert, marginTop: 8 }}>{metin}</div>
      </div>
      <Ikon t={t} bas={bas + 0.15} ad={ikon} x={1225} y={y + 95} boyut={96} zemin={renk} />
    </>
  );
};

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(0, "calcium")} metin="CALCIUM" renk={RENK.altin} capa={[860, 590]} konum={[870, 900]} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "some medicines") - 0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={1850} y={180} boyut={100} hiza="sag" />
      <Kart t={t} bas={K(1, "ciprofloxacin")} y={430} ad="CIPROFLOXACIN" metin="NOT WITH YOGURT OR DAIRY ON ITS OWN" renk={RENK.mercan} ikon="carpi" />
      <Kart t={t} bas={K(2, "levothyroxine")} y={660} ad="LEVOTHYROXINE" metin="ASK YOUR PHARMACIST ABOUT TIMING" renk={RENK.koyuYesil} ikon="saat" />
    </>
  );
};

export default S51;
