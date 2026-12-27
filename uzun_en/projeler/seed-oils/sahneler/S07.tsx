import React from "react";
import { ANTON, Baslik, BaslikBlok, Etiket, INTER, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani,
  pop, sol } from "../kutuphane";

// Tartışma yeni değil; 2024 sonunda yükseldi
const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t24 = K(1, "late 2024");
  const [sc, al] = pop(t, K(2, "unknowingly") - 0.1, 0.6);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 40, 1780])}>
        <Etiket t={t} bas={K(2, "seed oils")} capa={[690, 470]} konum={[330, 380]} metin="SEED OILS" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, t24 - 0.4, 0.7))} genislik={900} opak={0.95} />
      <BaslikBlok t={t} bas={K(0, "not new")} bitis={t24 - 0.2} satirlar={["NOT A NEW", "DEBATE"]} x={70} y={170} boyut={88} />
      <Baslik t={t} bas={K(1, "louder")} bitis={t24 - 0.1} metin="LOUDER" x={1850} y={200} boyut={100} hiza="sag" renk={RENK.mercan} />
      <Baslik t={t} bas={t24} metin="LATE 2024" x={1520} y={190} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "Robert")} metin="ROBERT F." x={1520} y={340} boyut={60} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "Kennedy")} metin="KENNEDY JR." x={1520} y={418} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "nominee")} metin="then nominee to lead the Health Department" x={1520} y={480} boyut={30} hiza="orta" genislik={560} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1230, top: 610, width: 580, transform: `scale(${sc})`, opacity: al * sol(t, 1e9),
          background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "22px 0 30px", textAlign: "center",
          boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 23, letterSpacing: 1, color: RENK.lacivert }}>HE WROTE: AMERICANS WERE BEING</div>
          <div style={{ fontFamily: ANTON, fontSize: 62, lineHeight: 1.25, marginTop: 10, color: RENK.mercan,
            opacity: eout(ilerle(t, K(2, "unknowingly"), 0.4)) }}>UNKNOWINGLY</div>
          <div style={{ fontFamily: ANTON, fontSize: 62, lineHeight: 1.25, color: RENK.mercan,
            opacity: eout(ilerle(t, K(2, "poisoned"), 0.4)) }}>POISONED</div>
        </div>
      )}
    </>
  );
};

export default S07;
