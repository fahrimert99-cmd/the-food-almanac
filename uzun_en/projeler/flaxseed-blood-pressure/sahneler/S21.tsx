// Sahne 21 — çift kör tasarım: ekmek tabağı solda, iki grup sağda.
import React from "react";
import { Baslik, eout, Etiket, Hap, ilerle, INTER, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; ust: string; buyuk: string; alt: string; renk: string }> = ({ t, bas, y, ust, buyuk, alt, renk }) => {
  const a = eout(ilerle(t, bas, 0.5));
  return (
    <div style={{ position: "absolute", left: 1220, top: y, width: 620, opacity: a, transform: `translateX(${(1 - a) * 40}px)`,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "14px 0 18px", textAlign: "center",
      boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: "Anton", fontSize: 84, lineHeight: 1.15, color: renk }}>{buyuk}</div>
      <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 28, color: RENK.lacivert }}>{alt}</div>
    </div>
  );
};

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [30, 45, 1820])}>
        {/* koyu tohumlar keten tohumu rengine boyanır */}
        <div style={{ position: "absolute", left: 500, top: 303, width: 232, height: 100, borderRadius: "50%", background: "#B5651D", mixBlendMode: "color" }} />
        <div style={{ position: "absolute", left: 500, top: 303, width: 232, height: 100, borderRadius: "50%", background: "#8a5526", mixBlendMode: "screen", opacity: 0.45 }} />
        <Etiket t={t} bas={K(1, "milled flaxseed")} capa={[620, 345]} konum={[300, 180]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Every day")} bitis={K(2, "neither") - 0.3} metin="FOODS EATEN DAILY" x={1530} y={220} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "neither")} metin="DOUBLE BLIND" x={1530} y={210} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "which was")} metin="flaxseed or placebo foods" x={1530} y={285} hiza="orta" genislik={620} />
      <Kart t={t} bas={K(1, "One group's")} y={360} ust="ONE GROUP" buyuk="30 GRAMS" alt="milled flaxseed in foods" renk={RENK.koyuYesil} />
      <Kart t={t} bas={K(2, "other group's")} y={620} ust="OTHER GROUP" buyuk="NONE" alt="no flaxseed in foods" renk={RENK.mercan} />
    </>
  );
};

export default S21;
