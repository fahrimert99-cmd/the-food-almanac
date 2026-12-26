// Sahne 43 — 3. alışkanlık: ekleme, yer değiştir.
import React from "react";
import { AdimAkisi, ANTON, BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Three"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 30, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(3, "cookies")} capa={[720, 320]} konum={[350, 240]} metin="COOKIES OR CHIPS?" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1390, top: 110, width: 100, height: 100, borderRadius: "50%", background: RENK.koyuYesil,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56,
        opacity: al, transform: `scale(${sc})` }}>3</div>
      <BaslikBlok t={t} bas={K(1, "Swap")} satirlar={s.meta.baslik!.satirlar} x={1440} y={310} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "260")} vurgu="≈ 260" not="calories in two large apples" x={1440} y={530} genislik={460} boyut={120} />
      <AdimAkisi t={t} x={1440} y={860} boyut={34} numarali={false} adimlar={[
        { bas: K(3, "Try one"), metin: "APPLE", renk: RENK.yesil },
        { bas: K(3, "in place of"), metin: "INSTEAD OF A SNACK", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S43;
