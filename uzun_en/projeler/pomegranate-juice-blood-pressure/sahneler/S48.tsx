// Sahne 48 — Bir: bardağı küçük tut. Sağ panelde deneme bilgisi.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 60, 1780])}>
        <Etiket t={t} bas={K(1, "glass")} capa={[250, 430]} konum={[330, 235]} metin="POMEGRANATE JUICE" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.5))} taraf="sag" genislik={960} opak={0.98} />
      <Baslik t={t} bas={K(0, "One")} metin="STEP 1 OF 5" x={1480} y={160} boyut={28} hiza="orta" font="inter" aralik={6} renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "small")} metin={b.satirlar[0]} x={1480} y={270} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(2, "two thirds")} vurgu={b.vurgu!} not="a day" x={1480} y={360} genislik={420} boyut={130} />
      <Liste t={t} x={1210} y={640} aralik={76} boyut={32} genislik={660} isaret="onay" ogeler={[
        { bas: K(2, "21 adults"), metin: "21 adults, high blood pressure" },
        { bas: K(2, "two weeks"), metin: "For two weeks" },
        { bas: K(2, "lowered"), metin: "Lower readings vs. water" },
      ]} />
      <div style={{ position: "absolute", left: 1210, top: 885, opacity: eout(ilerle(t, K(2, "one trial"), 0.5)), fontFamily: INTER,
        fontWeight: 800, fontSize: 24, letterSpacing: 3, color: RENK.koyuYesil }}>ONE SMALL TRIAL</div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(2, "one trial")} />}
    </>
  );
};

export default S48;
