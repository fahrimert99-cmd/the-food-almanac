// Sahne 15 — konfor: yan etkiler en az kivide, en çok psyllium'da.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = [
    { bas: K(1, "least common"), metin: "FEWEST: KIWI", renk: RENK.yesil },
    { bas: K(1, "most common"), metin: "MOST: PSYLLIUM", renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "Kiwi")} capa={[1495, 605]} konum={[1660, 410]} metin="KIWI" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sol" genislik={700} opak={0.96} />
      <Baslik t={t} bas={K(0, "shine")} metin="COMFORT" x={80} y={300} boyut={130} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "Side effects")} metin="Side effects" x={84} y={420} boyut={44} />
      {satirlar.map((h, i) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={i} style={{ position: "absolute", left: 80, top: 510 + i * 110, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
            <Hap metin={h.metin} renk={h.renk} boyut={38} />
          </div>
        );
      })}
    </>
  );
};

export default S15;
