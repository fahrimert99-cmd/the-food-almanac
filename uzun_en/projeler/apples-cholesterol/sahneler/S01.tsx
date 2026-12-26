// Sahne 1 — kanca: LDL, 40 yetişkin, 2 elma, 8 hafta, –%4.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tYetiskin = K(1, "Forty adults"), tElma = K(1, "two apples"), tHafta = K(1, "eight weeks");
  const tGiris = K(0, "LDL");
  const aH = eout(ilerle(t, tHafta, 0.4));
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [50, 60, 1760])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tGiris} bitis={tYetiskin - 0.2} metin="LDL A BIT" x={1450} y={340} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "high")} bitis={tYetiskin - 0.2} metin="HIGH?" x={1450} y={480} boyut={120} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={tYetiskin} metin="40 ADULTS" x={1450} y={185} boyut={38} hiza="orta" renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={tElma} metin={b.satirlar[0]} x={1450} y={295} boyut={124} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tElma + 0.2} metin={b.satirlar[1]} x={1450} y={425} boyut={124} hiza="orta" renk={RENK.koyuYesil} />
      {/* 8 haftalık şerit */}
      <div style={{ position: "absolute", left: 1450, top: 525, transform: "translateX(-50%)", display: "flex", gap: 12, opacity: aH }}>
        {Array.from({ length: 8 }, (_, i) => {
          const [sc, al] = pop(t, tHafta + i * 0.08, 0.35);
          return (
            <div key={i} style={{ width: 58, height: 58, borderRadius: 12, background: RENK.yesil, color: "#fff", opacity: al,
              transform: `scale(${sc})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 30 }}>{i + 1}</div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 1450, top: 596, transform: "translateX(-50%)", opacity: aH, fontFamily: INTER, fontWeight: 800,
        fontSize: 28, letterSpacing: 6, color: RENK.lacivert }}>WEEKS</div>
      <VurguRozet t={t} bas={K(2, "4 percent")} vurgu={b.vurgu!} not={b.not} x={1450} y={665} genislik={600} boyut={130} />
    </>
  );
};

export default S01;
