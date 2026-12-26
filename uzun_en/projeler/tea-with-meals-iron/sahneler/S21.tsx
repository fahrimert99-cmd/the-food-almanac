// Sahne 21 — çalışmanın sınırları: küçük, genç kadınlar, tek öğün.
import React from "react";
import { Etiket, INTER, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIp = K(1, "useful clue"), tKural = K(1, "firm rule"), tDene = K(2, "costs nothing");
  const [sc, al] = pop(t, tDene, 0.55);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 50, 1800])}>
        <Etiket t={t} bas={K(0, "one kind of meal")} bitis={tIp} capa={[330, 640]} konum={[640, 870]} renk={RENK.altin} metin="ONE MEAL" />
      </Kamera>
      <Liste t={t} x={130} y={140} aralik={80} boyut={38} isaret="nokta" ogeler={[
        { bas: K(0, "very small"), metin: "Very small study", renk: RENK.altin },
        { bas: K(0, "young women"), metin: "Young women", renk: RENK.altin },
        { bas: K(0, "one kind"), metin: "One kind of meal", renk: RENK.altin },
      ]} />
      <Not t={t} bas={tIp} metin="A USEFUL CLUE" x={1400} y={150} hiza="orta" agirlik={800} boyut={52} renk={RENK.koyuYesil} />
      <Not t={t} bas={tKural} metin="not a firm rule at 70" x={1400} y={225} hiza="orta" boyut={40} />
      <div style={{ position: "absolute", left: 1400, top: 330, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.koyuYesil, color: "#fff", borderRadius: 999, padding: "14px 36px", fontFamily: INTER, fontWeight: 800, fontSize: 34 }}>
        COSTS NOTHING TO TRY
      </div>
    </>
  );
};

export default S21;
