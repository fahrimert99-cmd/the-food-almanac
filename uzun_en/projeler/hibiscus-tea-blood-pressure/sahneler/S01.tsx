// Sahne 1 — üç fincan ve sistolik basınçtaki fark.
import React from "react";
import { ANTON, BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const FINCAN: [number, number][] = [[360, 440], [590, 385], [800, 510]];

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBp = K(0, "blood pressure"), tCup = K(1, "three cups"), tYedi = K(1, "7");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {FINCAN.map(([x, y], i) => {
          const [sc, al] = pop(t, tCup + i * 0.22, 0.5);
          return (
            <div key={i} style={{ position: "absolute", left: x - 32, top: y - 32, width: 64, height: 64, borderRadius: "50%",
              background: RENK.lacivert, color: "#fff", border: `4px solid ${RENK.kagitAcik}`, display: "flex", alignItems: "center",
              justifyContent: "center", fontFamily: ANTON, fontSize: 34, transform: `scale(${sc})`, opacity: al }}>{i + 1}</div>
          );
        })}
        <Etiket t={t} bas={K(1, "hibiscus")} capa={[470, 620]} konum={[330, 850]} metin="HIBISCUS TEA" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={tBp} bitis={K(1, "In a Tufts") - 0.1} satirlar={["BLOOD PRESSURE", "CREEPING UP?"]} x={1550} y={420}
        boyut={100} hiza="orta" />
      <Not t={t} bas={K(1, "Tufts trial")} metin="A TUFTS TRIAL" x={1550} y={200} boyut={34} renk={RENK.altin} hiza="orta" genislik={600} agirlik={800} />
      <BaslikBlok t={t} bas={tCup} satirlar={s.meta.baslik!.satirlar} x={1550} y={330} boyut={132} hiza="orta" />
      <VurguRozet t={t} bas={tYedi - 0.05} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1550} y={590} genislik={480} boyut={150} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "Tufts") + 0.1} metin={s.meta.etiket} />}
    </>
  );
};

export default S01;
