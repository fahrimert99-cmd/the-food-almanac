// Sahne 16 — kelime listesi testi: daha az tekrar hatası (örnek liste temsili).
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOrnek = K(1, "they were");
  const tTekrar = K(1, "repeat");
  const tSaid = K(1, "already said");
  const kelimeler = [
    { bas: tOrnek, metin: "APPLE" },
    { bas: tOrnek + 0.35, metin: "RIVER" },
    { bas: tOrnek + 0.7, metin: "CHAIR" },
    { bas: tTekrar + 0.2, metin: "APPLE" },
  ];
  const aBas = eout(ilerle(t, K(0, "word-list"), 0.5));
  const [sc, al] = pop(t, tSaid, 0.5);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1800])}>
        <Etiket t={t} bas={K(0, "blueberry group")} capa={[1400, 480]} konum={[1560, 300]} metin="BLUEBERRY GROUP" renk={RENK.yesil} />
        <div style={{ position: "absolute", left: 650, top: 300, transform: "translateX(-50%)", opacity: aBas, textAlign: "center", whiteSpace: "nowrap" }}>
          <div style={{ fontFamily: ANTON, fontSize: 54, color: RENK.koyuYesil }}>WORD-LIST TEST</div>
        </div>
        {kelimeler.map((k, i) => {
          const a = eout(ilerle(t, k.bas, 0.35));
          const tekrar = i === 3;
          return (
            <div key={i} style={{ position: "absolute", left: 650, top: 388 + i * 64, transform: `translateX(-50%) translateY(${(1 - a) * 10}px)`,
              opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 40, lineHeight: "54px", letterSpacing: 3, whiteSpace: "nowrap",
              padding: "0 24px", borderRadius: 999, color: tekrar ? RENK.mercan : RENK.lacivert,
              border: `4px solid ${tekrar ? RENK.mercan : "transparent"}` }}>{k.metin}</div>
          );
        })}
        <div style={{ position: "absolute", left: 650, top: 648, transform: `translateX(-50%) scale(${sc})`, opacity: al, fontFamily: INTER,
          fontWeight: 800, fontSize: 26, whiteSpace: "nowrap", color: RENK.mercan }}>ALREADY SAID</div>
        <div style={{ position: "absolute", left: 650, top: 700, transform: "translateX(-50%)", opacity: eout(ilerle(t, tOrnek, 0.4)),
          fontFamily: INTER, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: RENK.altin }}>ILLUSTRATIVE</div>
      </Kamera>
      <VurguRozet t={t} bas={K(0, "fewer")} vurgu="FEWER" not="repetition errors" x={1500} y={96} boyut={70} genislik={380}
        bitis={1e9} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S16;
