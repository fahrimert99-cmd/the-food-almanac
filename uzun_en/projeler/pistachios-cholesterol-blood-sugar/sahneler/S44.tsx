import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Defterin boş sayfasına bulgular yazılır
const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = (bas: number, y: number, ust: string, alt: string, renk: string) => {
    const a = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 0, top: y, width: 500, textAlign: "center", opacity: a, transform: `translateY(${(1 - a) * 12}px)` }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 52, lineHeight: 1.2, color: renk, whiteSpace: "nowrap" }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [20, 12, 1880], [80, 46, 1760])}>
        <div style={{ position: "absolute", left: 575, top: 378, width: 500, height: 340, transform: "rotate(-14deg)" }}>
          {satir(K(0, "30 people") - 0.1, 0, "TYPE 2 DIABETES", "30 PEOPLE", RENK.lacivert)}
          {satir(K(1, "Fasting glucose"), 120, "FASTING GLUCOSE", "NO CHANGE", RENK.mercan)}
          {satir(K(1, "marker"), 240, "AVERAGE SUGAR MARKER", "SLIGHT DIP", RENK.koyuYesil)}
        </div>
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "feeding study")} metin="PISTACHIOS" capa={[1340, 330]} konum={[1610, 190]} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S44;
