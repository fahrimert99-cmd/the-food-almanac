// Sahne 54 — özet: laboratuvar/hayvan bulguları, insanda kesin bağ yok.
import React from "react";
import { AdimAkisi, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Kitap sayfasına yazılan not
const Sayfa: React.FC<{ t: number; bas: number; x: number; ust: string; buyuk: string[]; alt: string; renk: string }> = ({
  t, bas, x, ust, buyuk, alt, renk,
}) => {
  const a = eout(ilerle(t, bas, 0.5));
  return (
    <div style={{ position: "absolute", left: x - 140, top: 520, width: 280, textAlign: "center", opacity: a,
      transform: `translateY(${(1 - a) * 14}px)`, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
      <div style={{ fontSize: 24, letterSpacing: 3, color: RENK.altin }}>{ust}</div>
      {buyuk.map((m) => <div key={m} style={{ fontSize: 33, lineHeight: 1.25, color: renk }}>{m}</div>)}
      <div style={{ fontSize: 24, marginTop: 10 }}>{alt}</div>
    </div>
  );
};

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        {/* mikroskop tabanındaki sahte gravür yazısı */}
        <div style={{ position: "absolute", left: 300, top: 850, width: 190, height: 80, borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(128,100,46,0.95) 55%, rgba(128,100,46,0))" }} />
        <Etiket t={t} bas={K(0, "High heat")} bitis={K(1, "In people")} capa={[800, 730]} konum={[900, 390]} metin="HEAT AND SMOKE" renk={RENK.mercan} />
        <Sayfa t={t} bas={K(0, "tumors")} x={1260} ust="IN ANIMALS" buyuk={["TUMORS"]} alt="at high doses" renk={RENK.mercan} />
        <Sayfa t={t} bas={K(1, "In people")} x={1570} ust="IN PEOPLE" buyuk={["NO DEFINITIVE", "LINK"]} alt="established so far" renk={RENK.koyuYesil} />
      </Kamera>
      <AdimAkisi t={t} x={1260} y={230} boyut={34} numarali={false} adimlar={[
        { bas: K(0, "compounds"), metin: "COMPOUNDS", renk: RENK.altin },
        { bas: K(0, "harm DNA"), metin: "DNA HARM", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S54;
