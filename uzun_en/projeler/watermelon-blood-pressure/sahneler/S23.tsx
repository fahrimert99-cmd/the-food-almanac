// Sahne 23 — küçük pilot çalışma: yaş, gerekenler ve finansman.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, Liste, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAras = K(1, "researchers"), tPara = K(2, "National");
  const p = eout(ilerle(t, tPara, 0.55));
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "volunteers")} capa={[560, 470]} konum={[950, 300]} metin="WATERMELON" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "small")} satirlar={s.meta.baslik?.satirlar ?? []} x={1510} y={200} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "41")} bitis={tAras - 0.3} vurgu="≈ 41" not="average age in years" x={1510} y={440} genislik={420} />
      <Not t={t} bas={tAras} bitis={tPara - 0.3} metin="MIGHT BE NEEDED:" x={1240} y={440} boyut={32} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1240} y={515} aralik={110} boyut={40} isaret="nokta" genislik={620} ogeler={[
        { bas: K(1, "larger study"), metin: "A larger study", renk: RENK.altin, bitis: tPara - 0.3 },
        { bas: K(1, "higher intake"), metin: "A higher intake", renk: RENK.altin, bitis: tPara - 0.3 },
      ]} />
      {p > 0 && (
        <div style={{ position: "absolute", left: 1180, top: 470, width: 660, padding: "30px 20px 36px", textAlign: "center",
          background: RENK.lacivert, borderRadius: 28, opacity: p, transform: `translateY(${(1 - p) * 30}px)`,
          boxShadow: "0 14px 32px rgba(48,40,34,0.28)" }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: "#E5B95C" }}>PAID FOR BY</div>
          <div style={{ fontFamily: ANTON, fontSize: 56, lineHeight: 1.25, color: "#fff", marginTop: 14 }}>
            NATIONAL WATERMELON<br />PROMOTION BOARD
          </div>
        </div>
      )}
    </>
  );
};

export default S23;
