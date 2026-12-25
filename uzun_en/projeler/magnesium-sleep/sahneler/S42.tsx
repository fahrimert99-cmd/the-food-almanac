// Sahne 42 — besin magnezyumu sınıra sayılmaz; lif ve yağlar; öğütülmüş seçenek.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gir = (bas: number) => eout(ilerle(t, bas, 0.5));
  return (
    <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1810])}>
      {/* Kart sağdaki fazladan tokmağı da örter; ilk kareden itibaren durur */}
      <div style={{ position: "absolute", left: 992, top: 92, width: 404, height: 322, boxSizing: "border-box", background: "#FCF8EC",
        border: `4px solid ${RENK.yesil}`, borderRadius: 28, boxShadow: "0 10px 26px rgba(48,40,34,0.18)", textAlign: "center",
        display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, color: RENK.lacivert, fontFamily: INTER }}>
        <div style={{ opacity: gir(K(0, "Food")), fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>FOOD MAGNESIUM</div>
        <div style={{ opacity: gir(K(0, "doesn't")), fontFamily: ANTON, fontSize: 70, lineHeight: 1.1, color: RENK.koyuYesil }}>DOESN'T<br />COUNT</div>
        <div style={{ opacity: gir(K(0, "toward")), fontWeight: 600, fontSize: 28 }}>toward the safety limit</div>
      </div>
      <Etiket t={t} bas={K(0, "fiber")} capa={[390, 750]} konum={[300, 450]} metin="FIBER" renk={RENK.yesil} boyut={32} />
      <Etiket t={t} bas={K(0, "healthy")} capa={[1255, 885]} konum={[1600, 935]} metin="HEALTHY FATS" renk={RENK.altin} boyut={32} />
      <Etiket t={t} bas={K(1, "ground")} capa={[850, 460]} konum={[560, 200]} metin="GROUND WORKS TOO" renk={RENK.koyuYesil} boyut={32} />
    </Kamera>
  );
};

export default S42;
