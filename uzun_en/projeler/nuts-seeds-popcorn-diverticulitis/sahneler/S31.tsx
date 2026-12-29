// Sahne 31 — hemşireler çalışması: en çok lif yiyenlerde daha düşük risk.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle,
  kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tN = K(0, "50,019"), tY = K(0, "24 years"), tFib = K(0, "fiber"), tPct = K(0, "14 percent"), tAz = K(0, "than women");
  const pP = eout(ilerle(t, tN - 0.3, 0.6));
  const cikis = tFib - 0.35;
  const sayilar = [
    { bas: tN, buyuk: "50,019", kucuk: "AMERICAN NURSES", y: 300 },
    { bas: tY, buyuk: "≈ 24", kucuk: "YEARS FOLLOWED", y: 540 },
  ];
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1780])}>
        <Etiket t={t} bas={tFib} metin="FIBER FOODS" capa={[520, 420]} konum={[330, 180]} renk={RENK.yesil} />
      </Kamera>
      <Panel a={pP} taraf="sag" genislik={1100} />
      {sayilar.map((o) => {
        const [sc, al] = pop(t, o.bas, 0.55);
        return (
          <div key={o.buyuk} style={{ position: "absolute", left: 1500, top: o.y, transform: `translate(-50%, 0) scale(${sc})`,
            opacity: al * sol(t, cikis), textAlign: "center", whiteSpace: "nowrap" }}>
            <div style={{ fontFamily: ANTON, fontSize: 140, lineHeight: 1.1, color: RENK.lacivert }}>{o.buyuk}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: RENK.altin }}>{o.kucuk}</div>
          </div>
        );
      })}
      <BaslikBlok t={t} bas={tFib - 0.05} satirlar={b.satirlar} x={1500} y={270} boyut={130} hiza="orta" renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={tPct} vurgu={b.vurgu!} x={1500} y={380} genislik={460} boyut={170} />
      <Not t={t} bas={tPct + 0.6} metin={b.not!} x={1500} y={640} hiza="orta" genislik={520} boyut={32} />
      <Not t={t} bas={tAz} metin="most fiber vs. least fiber" x={1500} y={760} hiza="orta" genislik={600} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S31;
