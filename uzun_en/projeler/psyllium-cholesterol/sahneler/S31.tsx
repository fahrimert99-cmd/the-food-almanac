import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// İlaç kullananlar: önce doktor
const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "don't adjust"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [120, 30, 1800], [160, 55, 1740])}>
        <Etiket t={t} bas={K(0, "numbers")} capa={[735, 560]} konum={[560, 260]} metin="NUMBERS MAY CHANGE" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(0, "plan")} capa={[1130, 690]} konum={[720, 870]} metin="PLAN MAY NEED WATCHING" renk={RENK.altin} boyut={30} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={560} />
      <Not t={t} bas={K(0, "insulin")} metin="On insulin or other glucose medicines?" x={1700} y={150} hiza="orta" genislik={360} boyut={34} agirlik={800} />
      <Baslik t={t} bas={K(0, "talk")} metin="TALK WITH" x={1700} y={370} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "your doctor")} metin="YOUR DOCTOR" x={1700} y={460} boyut={68} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "before")} metin="FIRST" x={1700} y={555} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1530, top: 660, width: 340, boxSizing: "border-box", padding: "22px 20px", textAlign: "center",
        background: RENK.mercan, color: "#fff", borderRadius: 24, opacity: al, transform: `scale(${sc})`, fontFamily: INTER, fontWeight: 800,
        fontSize: 34, lineHeight: 1.3, boxShadow: "0 10px 24px rgba(48,40,34,0.2)" }}>
        Don't adjust a dose on your own
      </div>
    </>
  );
};

export default S31;
