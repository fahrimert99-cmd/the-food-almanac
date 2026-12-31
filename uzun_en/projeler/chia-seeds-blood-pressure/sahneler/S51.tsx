// Sahne 51 — insülin/hipoglisemi, bağırsak hastalığı, lif kısıtı: başlamadan danış.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "get advice"), 0.55);
  const tListe = K(0, "serious bowel");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "insulin")} bitis={tListe - 0.2} capa={[1060, 560]} konum={[1010, 200]} metin="INSULIN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "low blood sugar")} bitis={tListe - 0.2} capa={[1430, 520]} konum={[1590, 250]} metin="LOW BLOOD SUGAR?" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, tListe - 0.3, 0.6))} taraf="sag" genislik={860} />
      <Baslik renk={RENK.lacivert} t={t} bas={tListe - 0.1} metin="ALSO CHECK IF" x={1200} y={300} boyut={70} />
      <Liste t={t} x={1200} y={400} boyut={38} aralik={110} isaret="nokta" genislik={660} ogeler={[
        { bas: tListe, metin: "Serious bowel condition", renk: RENK.altin },
        { bas: K(0, "told to limit"), metin: "Told to limit fiber", renk: RENK.altin },
      ]} />
      <div style={{ position: "absolute", left: 960, top: 848, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, borderRadius: 999, padding: "14px 40px", fontFamily: "Anton", fontSize: 52, color: "#fff" }}>
        GET ADVICE BEFORE STARTING
      </div>
    </>
  );
};

export default S51;
