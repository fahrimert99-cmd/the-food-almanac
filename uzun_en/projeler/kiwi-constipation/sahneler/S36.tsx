// Sahne 36 — aktinidin: laboratuvarda protein, insanda kanıt yok.
import React from "react";
import { BaslikBlok, Etiket, Ikon, KaynakEtiketi, Kamera, INTER, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, ust: string, alt: string, top: number, renk: string) => {
    const p = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 1440, top, width: 420, opacity: p, transform: `translateX(${(1 - p) * 30}px)`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "56px 20px 22px", textAlign: "center",
        boxSizing: "border-box", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 32 }}>{ust}</div>
        <div style={{ fontSize: 26, color: renk, marginTop: 6 }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [120, 60, 1700])}>
        <Etiket t={t} bas={K(0, "kiwi")} capa={[850, 400]} konum={[620, 230]} metin="KIWI" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "actinidin")} satirlar={["ACTINIDIN"]} x={300} y={420} hiza="orta" boyut={96} />
      <BaslikBlok t={t} bas={K(0, "natural enzyme")} satirlar={["NATURAL ENZYME"]} x={300} y={520} hiza="orta" boyut={48} renkler={[RENK.koyuYesil]} />
      {kart(K(1, "break down"), "BREAKS DOWN PROTEIN", "IN LAB MODELS", 230, RENK.yesil)}
      <Ikon t={t} bas={K(1, "lab models")} ad="onay" x={1650} y={230} boyut={84} />
      {kart(K(1, "constipation"), "CONSTIPATION ROLE", "NOT SHOWN IN PEOPLE", 530, RENK.mercan)}
      <Ikon t={t} bas={K(1, "shown")} ad="soru" x={1650} y={530} boyut={84} zemin={RENK.mercan} />
    </>
  );
};

export default S36;
