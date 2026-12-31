// Sahne 49 — zamanlama: öğünle birlikte, yatmaya yakın değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        {/* görselin sağ kenarını kâğıda yumuşat */}
        <div style={{ position: "absolute", left: 1090, top: 0, width: 110, height: 1080, background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)})` }} />
        <Etiket t={t} bas={K(2, "meals")} capa={[520, 760]} konum={[300, 900]} metin="MEAL" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1200, top: 170, opacity: eout(ilerle(t, K(0, "timing"), 0.5)), fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 8, color: RENK.altin }}>THIRD · TIMING</div>
      <Not t={t} bas={K(1, "No")} bitis={K(2, "Taking") - 0.1} metin="No clearly best hour has been proven" x={1200} y={250} boyut={48} genislik={620} agirlik={800} />
      <Ikon t={t} bas={K(1, "hour")} bitis={K(2, "Taking") - 0.1} ad="soru" x={1270} y={470} boyut={130} zemin={RENK.altin} />
      {t >= K(2, "Taking") - 0.1 && (
        <BaslikBlok t={t} bas={K(2, "around meals")} satirlar={m.baslik!.satirlar.slice(0, 1)} x={1200} y={300} boyut={84} renkler={[RENK.koyuYesil]} />
      )}
      <BaslikBlok t={t} bas={K(2, "against")} satirlar={m.baslik!.satirlar.slice(1)} x={1200} y={410} boyut={84} renkler={[RENK.mercan]} />
      <Liste t={t} x={1200} y={540} aralik={120} boyut={38} genislik={660} isaret="onay"
        ogeler={[{ bas: K(2, "with or"), metin: "With or around meals" }]} />
      <Liste t={t} x={1200} y={660} boyut={38} genislik={660} isaret="carpi"
        ogeler={[{ bas: K(2, "close to bedtime"), metin: "Close to bedtime", renk: RENK.mercan }]} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(2, "Britain's")} />}
    </>
  );
};

export default S49;
