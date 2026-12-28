// Sahne 22 — 2022 çalışması: fark daha küçük (%47'ye kadar); sıcaklık ve süre artınca düzey yükselir.
import React from "react";
import { ANTON, BaslikBlok, Baslik, Etiket, Hap, IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle,
  kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik;
  const cikis = c[1].bas - 0.25;
  const tSic = K(1, "temperature"), tSure = K(1, "cooking time"), tArt = K(1, "went up");
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 20, 1860], [30, 50, 1760])}>
        {/* görseldeki kâğıt tonu dikişi: sağ taraf düz kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 1125, top: 0, width: 795, height: 1080,
          background: "linear-gradient(to right, rgba(248,242,225,0) 0px, rgba(248,242,225,0.9) 60px, #F8F3E3 130px, #F8F3E3 100%)" }} />
        <Etiket t={t} bas={K(0, "french fries")} bitis={cikis} capa={[360, 390]} konum={[250, 215]} metin="FRENCH FRIES" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {/* 1. cümle: daha az, ama fark daha küçük */}
      <Baslik t={t} bas={K(0, "less")} bitis={cikis} metin="AIR FRYING: LESS" x={1520} y={290} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(0, "smaller")} bitis={cikis} metin="SMALLER GAP" x={1520} y={400} boyut={58} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "up to")} bitis={cikis} vurgu="≤ 47%" not="less than deep frying" x={1520} y={490} genislik={460} boyut={140} />
      {/* 2. cümle: sıcaklık ve süre */}
      {b && <BaslikBlok t={t} bas={tSic} satirlar={[b.satirlar[0]]} x={1520} y={330} boyut={88} hiza="orta" />}
      {b && <Baslik t={t} bas={tArt - 0.1} metin={b.satirlar[1]} x={1520} y={432} boyut={88} renk={RENK.koyuYesil} hiza="orta" />}
      {([["TEMPERATURE", tSic], ["COOKING TIME", tSure]] as const).map(([ad, bas], i) => {
        const [sc, al] = pop(t, bas, 0.5);
        const p = eout(ilerle(t, tArt - 0.1, 0.6));
        return (
          <div key={ad} style={{ position: "absolute", left: 1520, top: 540 + i * 108, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
            display: "flex", alignItems: "center", gap: 18, background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999,
            padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert, whiteSpace: "nowrap" }}>
            {ad}
            <span style={{ display: "flex", transform: `rotate(-90deg) translateX(${p * 6}px)` }}><IkonYol ad="ok" boyut={46} renk={RENK.mercan} kalinlik={7} /></span>
          </div>
        );
      })}
    </>
  );
};

export default S22;
