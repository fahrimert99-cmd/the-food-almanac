import React from "react";
import { Etiket, Kamera, Liste, RENK, INTER, ANTON, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Paketi çevir, içindekiler listesinde üç ifadeyi ara; anason yağı yalnızca aroma.
const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bK = K(1, "Look") - 0.1;
  const aK = eout(ilerle(t, bK, 0.5));
  const [sc, al] = pop(t, K(2, "Anise oil") - 0.05, 0.55);
  const aF = eout(ilerle(t, K(2, "flavoring") - 0.05, 0.4));
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1840])}>
        <Etiket t={t} bas={K(0, "turn the bag")} bitis={K(0, "ingredients") - 0.25} capa={[740, 420]} konum={[840, 230]} renk={RENK.altin} metin="TURN IT OVER" />
        <Etiket t={t} bas={K(0, "ingredients")} bitis={K(1, "Look")} capa={[1220, 520]} konum={[760, 110]} renk={RENK.altin} metin="READ INGREDIENTS" />
      </Kamera>
      <div style={{ position: "absolute", left: 1450, top: 118, width: 430, height: 400, opacity: aK, transform: `translateY(${(1 - aK) * 14}px)`,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ textAlign: "center", paddingTop: 18, fontFamily: ANTON, fontSize: 52, color: RENK.lacivert }}>LOOK FOR</div>
      </div>
      <Liste t={t} x={1470} y={232} aralik={90} boyut={29} genislik={420} isaret="onay" ogeler={[
        { bas: K(1, "licorice extract"), metin: "LICORICE EXTRACT" },
        { bas: K(1, "licorice root"), metin: "LICORICE ROOT" },
        { bas: K(1, "glycyrrhizin"), metin: "GLYCYRRHIZIN" },
      ]} />
      <div style={{ position: "absolute", left: 1500, top: 540, width: 370, opacity: al, transform: `scale(${sc})`, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "12px 10px 16px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 46, color: RENK.lacivert }}>ANISE OIL ALONE</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.mercan, opacity: aF }}>= FLAVORING ONLY</div>
      </div>
    </>
  );
};
export default S35;
