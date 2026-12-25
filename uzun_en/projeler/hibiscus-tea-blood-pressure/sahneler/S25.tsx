// Sahne 25 — 2015 meta-analizi: 5 çalışma, iki sayıdaki düşüş.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Yatay çubuk: sayı söylendiği anda uzar (ölçek: 7.6 = 430 px)
const Cubuk: React.FC<{ t: number; bas: number; adBas: number; y: number; ad: string; deger: number; renk: string }> = ({ t, bas, adBas, y, ad, deger, renk }) => {
  const p = eout(ilerle(t, bas, 0.45));
  const w = (deger / 7.6) * 430 * p;
  return (
    <div style={{ position: "absolute", left: 1200, top: y, opacity: eout(ilerle(t, adBas, 0.4)) }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert, marginBottom: 8 }}>{ad}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: w, height: 76, borderRadius: 12, background: renk }} />
        {p > 0 && <div style={{ fontFamily: ANTON, fontSize: 72, color: renk, opacity: p }}>–{deger}</div>}
      </div>
    </div>
  );
};

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUst = K(1, "7.6"), tAlt = K(1, "3.5");
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1810])}>
        <Etiket t={t} bas={K(0, "review")} capa={[840, 470]} konum={[420, 290]} metin="HIBISCUS TEA" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "five")} satirlar={s.meta.baslik!.satirlar} x={1500} y={190} boyut={130} hiza="orta" />
      <Not t={t} bas={K(0, "390")} metin={s.meta.baslik!.not!} x={1500} y={272} boyut={44} hiza="orta" agirlik={800} />
      <Not t={t} bas={K(1, "top number")} metin="average fall, points" x={1500} y={430} boyut={28} hiza="orta" renk={RENK.gri} />
      <Cubuk t={t} bas={tUst} y={500} ad="TOP" deger={7.6} renk={RENK.koyuYesil} adBas={K(1, "top number")} />
      <Cubuk t={t} bas={tAlt} y={660} ad="BOTTOM" deger={3.5} renk={RENK.yesil} adBas={K(1, "bottom")} />
    </>
  );
};

export default S25;
