// Sahne 23 — ikinci Brezilya denemesi: 200 kadın, günde 3 g, 2 yıl, egzersiz yok.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani,
  pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t200 = K(1, "200"), t3g = K(1, "three grams"), tPl = K(1, "or placebo"), tYil = K(1, "two years"), tNo = K(1, "no exercise");
  const [sc, al] = pop(t, tYil, 0.55);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* takvimdeki bozuk rakamlar boş sayfa ile örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="570,247 874,247 872,330 866,420 846,466 700,458 549,448 562,350" fill="#F4F2EA" />
        </svg>
        <div style={{ position: "absolute", left: 556, top: 290, width: 312, textAlign: "center", transform: `scale(${sc}) rotate(1.5deg)`,
          opacity: al, fontFamily: INTER, fontWeight: 800, fontSize: 56, color: RENK.lacivert }}>2 YEARS</div>
        <Etiket t={t} bas={t3g} capa={[320, 710]} konum={[320, 930 - 30]} metin="3 g CREATINE A DAY" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "much longer")} satirlar={s.meta.baslik!.satirlar} x={1490} y={210} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={t200} vurgu="200" not="postmenopausal women, thinning bones" x={1490} y={420} genislik={620} boyut={130} />
      <div style={{ position: "absolute", left: 1490, top: 690, transform: "translateX(-50%)", opacity: eout(ilerle(t, tPl, 0.4)),
        whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 38, color: RENK.lacivert }}>CREATINE vs PLACEBO</div>
      <Ikon t={t} bas={tNo} ad="carpi" x={1250} y={820} boyut={76} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1308, top: 797, opacity: eout(ilerle(t, tNo, 0.4)), whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>NO EXERCISE PROGRAM</div>
    </>
  );
};

export default S23;
