// Sahne 35 — dengeli sonuç: bir kâse çorbadan korkma; riskli gruplar doktora sorsun.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSor = c[2].bas - 0.2;
  const satirlar = s.meta.baslik?.satirlar ?? ["", ""];
  const [sc, al] = pop(t, K(2, "ask your doctor"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        {/* görselin sağ yarısı daha açık tonlu: sol tarafın tonuna eşitle */}
        <div style={{ position: "absolute", left: 1208.5, top: 0, width: 712, height: 1080, mixBlendMode: "multiply",
          background: "linear-gradient(to right, #fff 0px, rgb(247,243,236) 3.5px, rgb(247,243,236) 55%, rgb(253,252,250) 100%)" }} />
        <Etiket t={t} bas={K(1, "Broth")} bitis={tSor} capa={[260, 800]} konum={[350, 140]} metin="BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "one small study")} bitis={tSor} capa={[970, 640]} konum={[1090, 140]} metin="ONE SMALL STUDY" renk={RENK.gri} />
      </Kamera>
      <Baslik t={t} bas={K(1, "some lead")} bitis={tSor} metin={satirlar[0]} x={1860} y={400} boyut={100} hiza="sag" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "amounts")} bitis={tSor} metin="Measured amounts vary" x={1860} y={460} hiza="sag" boyut={36} />
      <Baslik t={t} bas={K(1, "should not scare")} bitis={tSor} metin={satirlar[1]} x={1860} y={590} boyut={100} hiza="sag" renk={RENK.koyuYesil} />
      <div>
        <Liste t={t} x={1260} y={300} aralik={110} boyut={36} isaret="nokta" genislik={620} ogeler={[
          { bas: K(2, "several cups"), metin: "Several cups a day", renk: RENK.altin },
          { bas: K(2, "pregnant"), metin: "Pregnant", renk: RENK.altin },
          { bas: K(2, "young children"), metin: "Serving young children", renk: RENK.altin },
        ]} />
      </div>
      <div style={{ position: "absolute", left: 1520, top: 680, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.koyuYesil, color: "#fff", borderRadius: 999, padding: "18px 40px", fontFamily: INTER, fontWeight: 800,
        fontSize: 40, letterSpacing: 2 }}>ASK YOUR DOCTOR</div>
    </>
  );
};

export default S35;
