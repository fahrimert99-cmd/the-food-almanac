// Sahne 6 — mikroplar tarladan kesme tahtasına: solda tarla, sağda kâğıt boşlukta liste.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop, INTER } from "../kutuphane";

const MIKROPLAR = [
  { ifade: "coli", metin: "E. COLI" },
  { ifade: "Salmonella", metin: "SALMONELLA" },
  { ifade: "Listeria", metin: "LISTERIA" },
];

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(1, "produce")} capa={[560, 660]} konum={[430, 470]} metin="PRODUCE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "soil")} capa={[640, 950]} konum={[640, 850]} metin="SOIL" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Germs")} metin={b.satirlar[0]} x={1290} y={190} boyut={150} renk={RENK.lacivert} />
      <Not t={t} bas={0.5} metin={b.not!} x={1294} y={285} boyut={32} renk={RENK.gri} />
      {MIKROPLAR.map((m, i) => {
        const [sc, al] = pop(t, K(1, m.ifade), 0.45);
        return (
          <div key={m.metin} style={{ position: "absolute", left: 1290, top: 360 + i * 76, transform: `scale(${sc})`,
            transformOrigin: "0 50%", opacity: al, display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap",
            background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "9px 30px 9px 20px",
            fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: RENK.murekkep }}>
            <span style={{ width: 18, height: 18, borderRadius: "50%", background: RENK.mercan }} />
            {m.metin}
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "from soil")} metin="CAN COME FROM" x={1294} y={640} boyut={28} renk={RENK.altin} font="inter" aralik={5} />
      <Liste t={t} x={1290} y={685} aralik={82} boyut={32} genislik={590} isaret="nokta" ogeler={[
        { bas: K(1, "soil or water"), metin: "SOIL OR WATER", renk: RENK.altin },
        { bas: K(1, "other people's"), metin: "OTHER PEOPLE'S HANDS", renk: RENK.altin },
        { bas: K(1, "your own"), metin: "YOUR CUTTING BOARD", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S06;
