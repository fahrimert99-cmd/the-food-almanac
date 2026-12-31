// Sahne 15 — 8 deneme: az yağlı diyetin üstüne psyllium.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDiet = K(0, "low fat diet"), t1 = K(1, "Psyllium") - 0.15;
  const hap = (bas: number, metin: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1530, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al * sol(t, t1),
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, borderRadius: 999, padding: "12px 36px",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 2, color: RENK.lacivert }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(1, "Psyllium")} capa={[300, 300]} konum={[690, 180]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {hap(K(0, "8 trials"), "8 TRIALS", 250)}
      {hap(K(0, "high cholesterol"), "HIGH CHOLESTEROL", 370)}
      <BaslikBlok t={t} bas={tDiet - 0.2} bitis={t1} satirlar={["ON TOP OF", "A LOW FAT DIET"]} x={1530} y={580} boyut={90} hiza="orta" />
      <BaslikBlok t={t} bas={t1 + 0.4} satirlar={["ON TOP OF", "A LOW FAT DIET"]} x={1530} y={220} boyut={78} hiza="orta" />
      <Not t={t} bas={K(1, "10 grams")} metin="about 10 grams a day" x={1530} y={390} boyut={40} hiza="orta" genislik={640} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "7 percent")} vurgu="–7%" not="LDL compared with placebo" x={1530} y={500} genislik={520} boyut={170} />
      <Not t={t} bas={K(1, "placebo fiber")} metin="more than a placebo fiber" x={1530} y={790} boyut={34} hiza="orta" genislik={640} />
    </>
  );
};

export default S15;
