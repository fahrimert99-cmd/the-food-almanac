// Sahne 11 — 48 erkek, dört içecek. Görselde üç bardak olduğundan dört içecek tek bardak kırpımıyla kart olarak dizilir.
import React from "react";
import { AbsoluteFill, BaslikBlok, GorselKart, INTER, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle,
  kameraYolu, kelimeZamani, pop } from "../kutuphane";

const ICECEKLER = [
  { ifade: "40 grams", metin: "40 g CASEIN", renk: RENK.koyuYesil },
  { ifade: "20 grams,", metin: "20 g CASEIN", renk: RENK.yesil },
  { ifade: "20 grams with", metin: "20 g + LEUCINE", renk: RENK.altin },
  { ifade: "placebo", metin: "PLACEBO", renk: RENK.gri },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  const p = eout(ilerle(t, gec, 0.6));
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])} />
      <Panel a={eout(ilerle(t, 0.2, 0.6)) * (1 - p)} taraf="sag" genislik={900} />
      <VurguRozet t={t} bas={K(0, "48")} bitis={gec} vurgu="48" not="healthy older men" x={1430} y={300} genislik={440} boyut={140} />
      <Not t={t} bas={K(0, "average age")} bitis={gec} metin="average age 72" x={1430} y={580} boyut={46} hiza="orta" genislik={600} agirlik={800} />
      <AbsoluteFill style={{ backgroundColor: RENK.kagit, opacity: p }} />
      <BaslikBlok t={t} bas={K(1, "four drinks") - 0.3} satirlar={["FOUR DRINKS"]} x={960} y={230} boyut={100} hiza="orta" />
      {ICECEKLER.map((o, i) => {
        const bas = K(1, o.ifade);
        const x = 300 + i * 440;
        const [sc, al] = pop(t, bas, 0.5);
        return (
          <React.Fragment key={o.metin}>
            <GorselKart t={t} bas={bas} gorsel="tam/11" kirp={[165, 555, 420, 900]} x={x} y={540} w={270} h={365} aci={i % 2 ? 1.5 : -1.5} />
            <div style={{ position: "absolute", left: x, top: 790, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
              background: o.renk, color: "#fff", borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>
              {o.metin}
            </div>
          </React.Fragment>
        );
      })}
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S11;
