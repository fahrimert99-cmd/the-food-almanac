// Sahne 38 — rengi izle: altın sarısı, kahverengi değil.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), [b1, b2] = s.meta.baslik!.satirlar;
  const pOlcek = eout(ilerle(t, K(2, "darker"), 1.2));
  const aOk = eout(ilerle(t, K(2, "more"), 0.5));
  const haplar = [
    { bas: K(2, "timer"), metin: "SHORTER TIMER", x: 1190 },
    { bas: K(2, "check early"), metin: "CHECK EARLY", x: 1610 },
  ];
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(1, "golden")} capa={[400, 450]} konum={[330, 200]} metin="GOLDEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "brown")} capa={[780, 470]} konum={[950, 220]} metin="BROWN" renk="#6B3A1E" />
      </Kamera>
      <Not t={t} bas={K(0, "color")} bitis={K(1, "golden") - 0.2} metin="Watch the color" x={1420} y={300} hiza="orta" boyut={52} agirlik={800} />
      <Baslik t={t} bas={K(1, "golden")} metin={b1} x={1420} y={260} boyut={108} hiza="orta" renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "not")} metin={b2} x={1420} y={390} boyut={108} hiza="orta" renk="#6B3A1E" />
      {/* temsili renk ölçeği */}
      <div style={{ position: "absolute", left: 1090, top: 540, width: 660 * pOlcek, height: 52, borderRadius: 26, overflow: "hidden" }}>
        <div style={{ width: 660, height: 52, background: "linear-gradient(to right, #EBCB6E, #C48A2E, #7A4320, #3E2112)" }} />
      </div>
      <div style={{ position: "absolute", left: 1090, width: 660, top: 612, display: "flex", justifyContent: "space-between",
        opacity: aOk, fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>
        <span style={{ fontSize: 22, color: RENK.gri }}>ILLUSTRATIVE</span>
        <span>MORE ACRYLAMIDE <span style={{ fontFamily: ANTON, color: RENK.altin }}>→</span></span>
      </div>
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 710, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={RENK.koyuYesil} boyut={30} />
          </div>
        );
      })}
    </>
  );
};

export default S38;
