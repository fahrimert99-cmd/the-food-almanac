// Sahne 46 — alışkanlık 5: önce yemek; takviye için doktora danış.
import React from "react";
import { ANTON, Baslik, Etiket, Kamera, Liste, RENK, SP, INTER, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Five"), 0.45);
  const tAsk = K(2, "ask your");
  const a = eout(ilerle(t, tAsk, 0.5));
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(1, "food")} capa={[860, 450]} konum={[900, 170]} metin="FOOD FIRST" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "lycopene")} capa={[350, 560]} konum={[560, 930]} metin="LYCOPENE SUPPLEMENT" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1500, top: 120, width: 100, height: 100, borderRadius: "50%", background: RENK.altin, color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, opacity: al, transform: `scale(${sc})` }}>5</div>
      <Baslik t={t} bas={K(1, "Think")} metin={s.meta.baslik!.satirlar[0]} x={1550} y={315} boyut={116} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1270, top: 430, width: 560, padding: "20px 0", textAlign: "center", opacity: a * sol(t, 1e9),
        transform: `translateY(${(1 - a) * 14}px)`, background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26,
        fontFamily: INTER, fontWeight: 800, fontSize: 34, lineHeight: 1.35, color: RENK.lacivert }}>
        ASK YOUR DOCTOR<br />OR PHARMACIST
      </div>
      <Liste t={t} x={1240} y={640} aralik={120} boyut={34} genislik={640} isaret="nokta" ogeler={[
        { bas: K(3, "stomach"), metin: "Stomach upset for some", renk: RENK.mercan },
        { bas: K(3, "aren't checked"), metin: "Not checked like medicines", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S46;
