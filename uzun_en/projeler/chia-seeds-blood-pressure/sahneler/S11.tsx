// Sahne 11 — ALA'nın az bir kısmı EPA/DHA'ya döner; chia balığın yerini tutmaz.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol, INTER } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(1, "So") - 0.1;
  const [sc, al] = pop(t, K(0, "small share"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "seafood")} capa={[900, 480]} konum={[230, 260]} renk={RENK.koyuYesil} metin="SEAFOOD" />
        <Etiket t={t} bas={K(2, "useful addition")} capa={[1147, 733]} konum={[1620, 890]} renk={RENK.koyuYesil} metin="USEFUL ADDITION" />
      </Kamera>
      <div style={{ opacity: sol(t, b1) }}>
        <AdimAkisi t={t} numarali={false} x={960} y={140} boyut={46} adimlar={[
          { bas: K(0, "ALA"), metin: "ALA", renk: RENK.yesil },
          { bas: K(0, "EPA"), metin: "EPA + DHA", renk: RENK.koyuYesil },
        ]} />
        <div style={{ position: "absolute", left: 960, top: 196, transform: `translateX(-50%) scale(${sc})`, opacity: al,
          fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: "#fff", background: RENK.mercan,
          borderRadius: 999, padding: "6px 22px", whiteSpace: "nowrap" }}>ONLY A SMALL SHARE</div>
      </div>
      <BaslikBlok t={t} bas={b1 + 0.15} bitis={K(2, "different") - 0.2} satirlar={["DOES NOT REPLACE SEAFOOD"]} x={960} y={104}
        boyut={82} hiza="orta" />
      <BaslikBlok t={t} bas={K(2, "different")} satirlar={["A DIFFERENT KIND OF OMEGA-3"]} x={960} y={104} boyut={82} hiza="orta"
        renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(2, "rarely")} metin="especially if you rarely eat fish" x={960} y={158} hiza="orta" genislik={900} />
    </>
  );
};

export default S11;
