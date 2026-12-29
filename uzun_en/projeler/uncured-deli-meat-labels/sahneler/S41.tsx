// Sahne 41 — 2012 laboratuvar testi: görsel sola kayar, sağda temsili karşılaştırma.
import React from "react";
import { ANTON, Baslik, BaslikBlok, Etiket, Hap, INTER, KaynakEtiketi, Kamera, Panel, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGrow = K(1, "let Listeria"), tEk = K(2, "Added natural");
  const a = (b: number) => eout(ilerle(t, b, 0.5));
  const cubuk = (ad: string, y: number, bas: number, renk: string) => (
    <div style={{ position: "absolute", left: 1320, top: y, width: 550, opacity: a(bas) }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert, marginBottom: 10 }}>{ad}</div>
      <div style={{ height: 46, width: 500 * eout(ilerle(t, bas + 0.1, 1.2)), borderRadius: 10, background: renk }} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/41" sinirla={false} pencere={kameraYolu(t, s.sure, [250, 30, 1840], [290, 60, 1760])}>
        {/* şişedeki sahte küçük yazı */}
        <div style={{ position: "absolute", left: 748, top: 668, width: 72, height: 26,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 55%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "ham cured")} capa={[1150, 760]} konum={[600, 905]} metin="TEST HAM" renk={RENK.mercan} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={780} opak={0.97} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "Natural")} satirlar={["NATURAL IS NOT", "SAFER HERE"]} x={1590} y={190} boyut={78} hiza="orta" />
      <Baslik t={t} bas={K(1, "laboratory test")} metin="LABORATORY TEST · 2012" x={1320} y={400} boyut={30} renk={RENK.altin} font="inter" aralik={2} />
      <div style={{ position: "absolute", left: 1320, top: 440, opacity: a(tGrow), fontFamily: ANTON, fontSize: 46, color: RENK.murekkep }}>LISTERIA GROWTH</div>
      {cubuk("CELERY-CURED HAM", 525, tGrow, RENK.mercan)}
      {cubuk("UNCURED CONTROL HAM", 635, K(1, "uncured control"), RENK.lacivert)}
      <div style={{ position: "absolute", left: 1320, top: 735, opacity: a(tGrow), fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
      <div style={{ position: "absolute", left: 1320, top: 800, opacity: a(tEk) }}>
        <Hap metin="+ NATURAL PRESERVATIVES" renk={RENK.yesil} boyut={28} />
      </div>
      <Baslik t={t} bas={K(2, "closed that gap")} metin="GAP CLOSED" x={1320} y={915} boyut={64} renk={RENK.koyuYesil} />
    </>
  );
};

export default S41;
