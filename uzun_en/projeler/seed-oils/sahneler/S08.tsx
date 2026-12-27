// Sahne 8 — iki soru: görsel solda, sorular sağda kart olarak.
import React from "react";
import { Baslik, BaslikBlok, Etiket, INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tIki = K(1, "two questions");
  const sorular = [
    { bas: K(2, "cause inflammation") - 0.2, ust: "QUESTION 1", metin: "INFLAMMATION?", renk: RENK.mercan, y: 470 },
    { bas: K(3, "your heart") - 0.3, ust: "QUESTION 2", metin: "YOUR HEART?", renk: RENK.yesil, y: 690 },
  ];
  const tYag = K(3, "the fats");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(2, "these oils")} capa={[330, 760]} konum={[150, 650]} metin="SEED OIL" renk={RENK.altin} />
        <Etiket t={t} bas={tYag} capa={[760, 700]} konum={[950, 560]} metin="LARD" renk={RENK.mercan} />
        <Etiket t={t} bas={tYag + 0.3} capa={[850, 885]} konum={[1100, 915]} metin="BUTTER" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "serious claim") - 0.1} bitis={tIki - 0.25} metin="SERIOUS CLAIM," x={1460} y={400} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "serious check") - 0.1} bitis={tIki - 0.25} metin="SERIOUS CHECK." x={1460} y={520} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <BaslikBlok t={t} bas={tIki} satirlar={b.satirlar} x={1480} y={170} boyut={100} hiza="orta" />
      {sorular.map((q) => {
        const [sc, al] = pop(t, q.bas, 0.55);
        return (
          <React.Fragment key={q.ust}>
            <div style={{ position: "absolute", left: 1180, top: q.y, width: 680, height: 170, boxSizing: "border-box", opacity: al,
              transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${q.renk}`, borderRadius: 28,
              padding: "24px 40px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)", fontFamily: INTER, fontWeight: 800 }}>
              <div style={{ fontSize: 26, letterSpacing: 6, color: q.renk }}>{q.ust}</div>
              <div style={{ fontSize: 54, color: RENK.lacivert, marginTop: 6 }}>{q.metin}</div>
            </div>
            <Ikon t={t} bas={q.bas + 0.25} ad="soru" x={1860 - 30} y={q.y} zemin={q.renk} boyut={76} />
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 1180, width: 680, top: 890, textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: 32,
        color: RENK.lacivert, opacity: eout(ilerle(t, K(3, "compared with"), 0.5)) * sol(t, 1e9) }}>vs. the fats people use instead</div>
    </>
  );
};

export default S08;
