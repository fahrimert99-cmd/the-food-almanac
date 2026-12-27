// Sahne 46 — düşükle uyanırsan: hızlı şeker, tekrar ölç; bilinç yoksa 911
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = s.cumleler[1].bas;
  const [sc, al] = pop(t, K(0, "repeating"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        {/* başlığın arkasından geçen duvar çizgisi yumuşatılır */}
        <div style={{ position: "absolute", left: 940, top: 90, width: 110, height: 150,
          background: `radial-gradient(ellipse 50% 60% at 50% 45%, ${kagit(1)} 0%, ${kagit(1)} 60%, ${kagit(0)} 100%)` }} />
        {/* cihazın üstündeki sahte yazı */}
        <div style={{ position: "absolute", left: 1218, top: 258, width: 68, height: 30, borderRadius: 8,
          background: "#c6c5c1", transform: "rotate(9deg)" }} />
        <Etiket t={t} bas={K(0, "fast sugar")} bitis={t2} capa={[730, 560]} konum={[760, 870]} metin="FAST SUGAR" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "wake up low")} bitis={t2 - 0.3} metin="IF YOU WAKE UP LOW" x={960} y={150} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "15 to 20")} bitis={t2} vurgu="15–20 g" not="of fast sugar" x={280} y={330} genislik={420} />
      <VurguRozet t={t} bas={K(0, "after 15")} bitis={t2} vurgu="15 MIN" not="then recheck" x={280} y={590} genislik={420} renk={RENK.yesil} />
      <div style={{ position: "absolute", left: 80, top: 830, opacity: al * sol(t, t2), transform: `scale(${sc})` }}>
        <Hap metin="REPEAT IF NEEDED" renk={RENK.yesil} boyut={30} />
      </div>
      <Panel a={eout(ilerle(t, t2, 0.6))} genislik={980} opak={0.97} />
      <Baslik t={t} bas={t2 + 0.1} metin="FOLLOW YOUR CARE PLAN" x={1860} y={200} boyut={68} renk={RENK.koyuYesil} hiza="sag" />
      <Liste t={t} x={1200} y={340} aralik={108} boyut={42} isaret="carpi" genislik={680} ogeler={[
        { bas: K(1, "can't be woken"), metin: "Can't be woken", renk: RENK.mercan },
        { bas: K(1, "can't swallow"), metin: "Can't swallow safely", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(1, "call 911")} vurgu="CALL 911" x={1520} y={610} genislik={640} boyut={140} renk={RENK.mercan} />
    </>
  );
};

export default S46;
