// Sahne 6 — kök, şeker ve meyan: glisirizin tatlı, kalbi ve tansiyonu etkileyebilir.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ETKI = [
    { bas: K(1, "heart"), metin: "HEART", y: 640 },
    { bas: K(1, "blood pressure"), metin: "BLOOD PRESSURE", y: 760 },
  ];
  const [sA, aA] = pop(t, K(1, "affect"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 25, 1830])}>
        <Etiket t={t} bas={K(1, "very sweet")} capa={[340, 620]} konum={[280, 180]} metin="VERY SWEET" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "black licorice")} capa={[930, 800]} konum={[1210, 890]} metin="BLACK LICORICE" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "glycyrrhizin")} metin={s.meta.baslik!.satirlar[0]} x={1470} y={270} boyut={122} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "glycyrrhizin") + 0.45} metin={s.meta.baslik!.not!} x={1470} y={360} boyut={34} hiza="orta" genislik={760} />
      <div style={{ position: "absolute", left: 1470, top: 520, transform: `translate(-50%, 0) scale(${sA})`, opacity: aA,
        fontFamily: "inherit", whiteSpace: "nowrap" }}>
        <Hap metin="CAN AFFECT" renk={RENK.lacivert} boyut={26} />
      </div>
      {ETKI.map((e) => {
        const [sc, al] = pop(t, e.bas, 0.5);
        return (
          <div key={e.metin} style={{ position: "absolute", left: 1470, top: e.y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
            <Hap metin={e.metin} renk={RENK.mercan} boyut={38} />
          </div>
        );
      })}
    </>
  );
};

export default S06;
