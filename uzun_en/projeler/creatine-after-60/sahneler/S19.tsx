// Sahne 19 — Brezilya denemesi: dört rulo mat = dört grup; sağda grup listesi.
import React from "react";
import { ANTON, BaslikBlok, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const MATLAR: [number, number][] = [[390, 530], [610, 525], [775, 505], [955, 495]];
const RENKLER = [RENK.gri, RENK.altin, RENK.koyuYesil, RENK.mercan];

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const baslar = [K(1, "placebo alone"), K(1, "creatine alone"), K(1, "placebo with strength"), K(1, "creatine with strength")];
  const adlar = ["PLACEBO", "CREATINE", "PLACEBO + TRAINING", "CREATINE + TRAINING"];
  const t60 = K(0, "60 older women"), tHafta = K(1, "24 weeks");
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        {MATLAR.map((m, i) => {
          const [sc, al] = pop(t, baslar[i], 0.5);
          return al > 0 ? (
            <div key={i} style={{ position: "absolute", left: m[0] - 40, top: m[1] - 40, width: 80, height: 80, borderRadius: "50%",
              background: RENKLER[i], border: `5px solid ${RENK.kagitAcik}`, boxSizing: "border-box", display: "flex", alignItems: "center",
              justifyContent: "center", color: "#fff", fontFamily: ANTON, fontSize: 40, opacity: al, transform: `scale(${sc})`,
              boxShadow: "0 8px 20px rgba(48,40,34,0.3)" }}>{i + 1}</div>
          ) : null;
        })}
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={t60} bitis={tHafta - 0.2} vurgu="60" not="older women, physically vulnerable" x={1560} y={360} genislik={500} boyut={150} />
      <BaslikBlok t={t} bas={tHafta} satirlar={s.meta.baslik!.satirlar} x={1560} y={190} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={tHafta + 0.3} bitis={baslar[0] - 0.15} vurgu="24 WEEKS" x={1560} y={450} genislik={460} boyut={88} />
      <Liste t={t} x={1300} y={430} boyut={34} aralik={104} genislik={600}
        ogeler={adlar.map((metin, i) => ({ bas: baslar[i], metin, renk: RENKLER[i] }))} />
    </>
  );
};

export default S19;
