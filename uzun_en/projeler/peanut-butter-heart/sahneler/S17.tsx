// Sahne 17 — bağlantı, kanıt değil: fıstık yiyenler başka yönlerden de farklı olabilir.
import React from "react";
import { Baslik, Etiket, Hap, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const FARKLAR = [
  { ifade: "exercise", metin: "EXERCISE", x: 70, y: 340 },
  { ifade: "smoking", metin: "SMOKING", x: 410, y: 340 },
  { ifade: "income", metin: "INCOME", x: 70, y: 430 },
  { ifade: "rest of their diet", metin: "REST OF DIET", x: 410, y: 430 },
];

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sm, am] = pop(t, K(1, "may also differ"), 0.45);
  const [sd, ad] = pop(t, K(1, "even after"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])}>
        <Etiket t={t} bas={K(1, "peanuts")} capa={[955, 690]} konum={[1070, 900]} metin="PEANUT SNACKERS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "links")} metin="LINKS," x={70} y={175} boyut={118} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "not proof")} metin="NOT PROOF" x={390} y={175} boyut={118} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 74, top: 272, opacity: am, transform: `scale(${sm})`, transformOrigin: "0 50%",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: RENK.lacivert }}>MAY ALSO DIFFER IN</div>
      {FARKLAR.map((f) => {
        const [sc, al] = pop(t, K(1, f.ifade), 0.45);
        return (
          <div key={f.metin} style={{ position: "absolute", left: f.x, top: f.y, opacity: al, transform: `scale(${sc})` }}>
            <Hap metin={f.metin} renk={RENK.mercan} boyut={30} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1600, top: 640, width: 270, opacity: ad, transform: `scale(${sd})`, textAlign: "center",
        background: RENK.lacivert, color: "#fff", borderRadius: 22, padding: "16px 10px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, lineHeight: 1.3 }}>EVEN AFTER<br />ADJUSTMENT</div>
    </>
  );
};

export default S17;
