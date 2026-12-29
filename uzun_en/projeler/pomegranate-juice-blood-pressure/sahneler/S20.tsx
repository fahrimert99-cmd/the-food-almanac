// Sahne 20 — farklı denemelerin kıyası doğrudan test değil; daha iyi test nasıl olurdu.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Ikon, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHayir = K(0, "not one direct test");
  const tIyi = K(2, "A trial");
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [50, 30, 1800])}>
        <Etiket t={t} bas={K(0, "different trials")} capa={[1120, 520]} konum={[1500, 330]} metin="SMALLER AMOUNTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "compared")} capa={[560, 430]} konum={[260, 270]} metin="LARGER AMOUNTS" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={tHayir} bitis={tIyi - 0.3} ad="carpi" x={1330} y={130} boyut={84} zemin={RENK.mercan} />
      <Not t={t} bas={tHayir + 0.15} bitis={tIyi - 0.3} metin="Not a direct head-to-head test" x={1270} y={108} hiza="sag" boyut={36} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "clue")} satirlar={["A CLUE,", "NOT A RULE"]} x={62} y={520} boyut={82} />
      <div style={{ position: "absolute", left: 960, top: 34, transform: "translateX(-50%)", opacity: eout(ilerle(t, tIyi, 0.5)),
        fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: RENK.altin, whiteSpace: "nowrap" }}>A BETTER TEST</div>
      <AdimAkisi t={t} x={960} y={118} boyut={34} numarali={false} adimlar={[
        { bas: K(2, "similar people"), metin: "SIMILAR PEOPLE", renk: RENK.yesil },
        { bas: K(2, "different amounts"), metin: "DIFFERENT AMOUNTS", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S20;
