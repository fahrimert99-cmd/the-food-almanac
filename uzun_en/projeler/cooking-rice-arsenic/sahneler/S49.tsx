import React from "react";
import { Baslik, Etiket, INTER, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Sahne 49: artan pirinci iki saat içinde buzdolabına
const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tCdc = c[4].bas;
  const a = eout(ilerle(t, K(4, "CDC"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1840])}>
        <Etiket t={t} bas={K(2, "cooked rice")} capa={[500, 580]} konum={[250, 330]} metin="COOKED RICE" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(4, "CDC")} />}
      <Baslik t={t} bas={K(1, "Handle")} bitis={c[2].bas - 0.2} metin="LEFTOVERS" x={1480} y={420} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "Get")} metin="CHILL IT" x={1480} y={200} boyut={136} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "two hours")} vurgu="2 HRS" not="in the fridge, at the latest" x={1480} y={300} genislik={420} />
      <div style={{ opacity: sol(t, tCdc - 0.3) }}>
        <Liste t={t} x={1170} y={590} aralik={110} boyut={38} isaret="carpi" genislik={700} ogeler={[
          { bas: K(3, "germ"), metin: "A germ in rice can make a toxin", renk: RENK.mercan },
          { bas: K(3, "reheating"), metin: "Reheating won’t destroy it", renk: RENK.mercan },
        ]} />
      </div>
      <div style={{ position: "absolute", left: 1170, top: 580, width: 620, opacity: a, transform: `translateY(${(1 - a) * 14}px)`,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "22px 30px", fontFamily: INTER,
        color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: 3, color: RENK.altin }}>CDC TRACED AN OUTBREAK</div>
        <div style={{ opacity: eout(ilerle(t, K(4, "day care"), 0.4)), fontWeight: 800, fontSize: 40, marginTop: 10 }}>Day care</div>
        <div style={{ opacity: eout(ilerle(t, K(4, "fried rice"), 0.4)), fontWeight: 800, fontSize: 40 }}>Fried rice</div>
        <div style={{ opacity: eout(ilerle(t, K(4, "left to cool"), 0.4)), fontWeight: 600, fontSize: 32, marginTop: 10, color: RENK.mercan }}>
          Rice left to cool at room temperature
        </div>
      </div>
    </>
  );
};

export default S49;
