// Sahne 55 — tek seferde beş şeyi değiştirme; birkaç ayda fark yoksa bırakıp paranı koru.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "If");
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 50, 1760])}>
        <Etiket t={t} bas={K(1, "stop")} capa={[800, 480]} konum={[360, 400]} metin="YOU CAN STOP" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "save")} capa={[1270, 700]} konum={[1610, 500]} metin="SAVE YOUR MONEY" renk={RENK.yesil} boyut={32} />
      </Kamera>
      {/* beş değişiklik: yalnızca biri seçili */}
      {Array.from({ length: 5 }, (_, i) => {
        const [sc, al] = pop(t, K(0, "five") + i * 0.1, 0.4);
        const sec = t >= K(0, "what helped") && i === 0;
        return (
          <div key={i} style={{ position: "absolute", left: 190 + i * 84 - 34, top: 260, width: 68, height: 68, borderRadius: "50%",
            opacity: al * sol(t, t2 - 0.2), transform: `scale(${sc})`, border: `5px solid ${sec ? RENK.yesil : RENK.lacivert}`,
            background: sec ? RENK.yesil : "#FCF8EC" }} />
        );
      })}
      <Baslik t={t} bas={K(0, "change")} bitis={t2 - 0.2} metin="NOT FIVE AT ONCE" x={360} y={420} boyut={56} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "few months")} vurgu="A FEW MONTHS" not="nothing meaningful changed?" x={1600} y={240} boyut={60} genislik={470} />
      <Baslik t={t} bas={K(0, "what helped")} bitis={t2 - 0.2} metin="SO YOU KNOW WHAT HELPED" x={300} y={500} boyut={34} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S55;
