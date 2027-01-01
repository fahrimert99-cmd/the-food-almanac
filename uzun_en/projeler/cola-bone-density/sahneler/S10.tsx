// Sahne 10 — üçüncü fikir: kola, sütün yerini mi alıyor?
import React from "react";
import { BaslikBlok, Etiket, IkonYol, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "third"), 0.5);
  const [so, ao] = pop(t, K(1, "taking the place"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 20, 1890], [30, 60, 1780])}>
        <Etiket t={t} bas={K(1, "glass of cola")} capa={[420, 300]} konum={[170, 420]} metin="COLA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "milk")} capa={[940, 420]} konum={[1150, 280]} metin="MILK" renk={RENK.yesil} />
      </Kamera>
      {/* koladan süte doğru "yerini alma" oku */}
      <div style={{ position: "absolute", left: 830, top: 120, opacity: ao, transform: `scale(${so})`, display: "flex", alignItems: "center", gap: 14,
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, color: RENK.lacivert, whiteSpace: "nowrap" }}>
        IN ITS PLACE? <IkonYol ad="ok" boyut={40} renk={RENK.altin} />
      </div>
      <div style={{ position: "absolute", left: 1330, top: 190, opacity: al, transform: `scale(${sc})`, background: RENK.altin, color: "#fff",
        borderRadius: 999, padding: "8px 24px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3 }}>IDEA 3</div>
      <BaslikBlok t={t} bas={K(1, "taking the place")} satirlar={s.meta.baslik!.satirlar} x={1860} y={350} boyut={94} hiza="sag" />
    </>
  );
};

export default S10;
