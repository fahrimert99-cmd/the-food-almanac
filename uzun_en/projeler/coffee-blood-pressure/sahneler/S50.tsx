// Sahne 50 — hassasiyet: doktor/eczacıya sor, ilacı kesme; hamilelik ve emzirme
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSor = K(1, "Ask your doctor"), tKes = K(1, "never stop"), tHam = K(2, "If you are pregnant");
  // üst şerit: aynı yerde sırayla değişen kartlar
  const kart = (bas: number, bitis: number, baslik: string, alt: string, altBas: number, renk: string) => {
    const a = eout(ilerle(t, bas, 0.45)) * sol(t, bitis, 0.3);
    if (a <= 0) return null;
    return (
      <div style={{ position: "absolute", left: 960, top: 46, transform: `translate(-50%, ${(1 - a) * -14}px)`, opacity: a,
        textAlign: "center", whiteSpace: "nowrap", background: "rgba(248,245,238,0.94)", borderRadius: 26, padding: "2px 34px 10px" }}>
        <div style={{ fontFamily: ANTON, fontSize: 88, lineHeight: 1.15, color: renk }}>{baslik}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert, opacity: eout(ilerle(t, altBas, 0.4)) }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "medicines")} bitis={tHam - 0.3} capa={[640, 600]} konum={[220, 440]} metin="SOME MEDICINES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "health conditions")} bitis={tHam - 0.3} capa={[1380, 640]} konum={[1660, 440]} metin="SOME CONDITIONS" renk={RENK.altin} />
      </Kamera>
      {kart(K(0, "more sensitive"), tSor - 0.3, "MORE SENSITIVE", "to caffeine", K(0, "to caffeine"), RENK.lacivert)}
      {kart(tSor, tKes - 0.3, "ASK ABOUT YOURS", "your doctor or pharmacist", K(1, "doctor"), RENK.koyuYesil)}
      {kart(tKes, tHam - 0.3, "DON'T STOP BP MEDICINE", "because of what you hear about coffee", K(1, "because"), RENK.mercan)}
      {kart(tHam, 1e9, "PREGNANT OR BREASTFEEDING?", "ask your provider how much caffeine is right", K(2, "ask your provider"), RENK.koyuYesil)}
    </>
  );
};

export default S50;
