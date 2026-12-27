// Sahne 22 — 2025 havuz analizi: ~10 deneme, LDL'de küçük düşüş.
import React from "react";
import { AdimAkisi, BaslikBlok, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tOn = K(0, "ten");
  const cipler = [
    { bas: K(1, "total cholesterol"), ad: "TOTAL CHOLESTEROL", x: 1385 },
    { bas: K(1, "triglycerides"), ad: "TRIGLYCERIDES", x: 1725 },
  ];
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [20, 50, 1780])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "pooled")} satirlar={b.satirlar} x={1430} y={175} boyut={104} hiza="orta" />
      {/* yaklaşık on randomize deneme: tek havuzda nokta sırası */}
      {Array.from({ length: 10 }, (_, i) => {
        const [sc, al] = pop(t, tOn + i * 0.1, 0.4);
        return <div key={i} style={{ position: "absolute", left: 1178 + i * 52, top: 385, width: 36, height: 36, borderRadius: "50%",
          background: i % 2 ? RENK.koyuYesil : RENK.yesil, opacity: al, transform: `scale(${sc})` }} />;
      })}
      <Not t={t} bas={K(0, "randomized")} metin="about ten randomized trials" x={1430} y={438} hiza="orta" genislik={600} boyut={30} />
      <VurguRozet t={t} bas={K(1, "under 4")} vurgu={b.vurgu!} not={b.not} x={1430} y={515} genislik={480} boyut={120} />
      {cipler.map((c) => {
        const [sc, al] = pop(t, c.bas, 0.5);
        return (
          <div key={c.ad} style={{ position: "absolute", left: c.x, top: 780, transform: `translateX(-50%) scale(${sc})`, opacity: al,
            width: 320, padding: "12px 0", textAlign: "center", background: "#FCF8EC", border: `3px solid ${RENK.lacivert}`, borderRadius: 20,
            fontFamily: INTER, color: RENK.lacivert }}>
            <div style={{ fontWeight: 800, fontSize: 25 }}>{c.ad}</div>
            <div style={{ fontWeight: 600, fontSize: 24, color: RENK.koyuYesil }}>little change</div>
          </div>
        );
      })}
      <AdimAkisi t={t} x={1550} y={920} boyut={24} numarali={false}
        adimlar={[{ bas: K(2, "practical part"), metin: "PRACTICAL PART", renk: RENK.altin }, { bas: K(2, "everyday"), metin: "EVERYDAY CHOICES", renk: RENK.yesil }]} />
    </>
  );
};

export default S22;
