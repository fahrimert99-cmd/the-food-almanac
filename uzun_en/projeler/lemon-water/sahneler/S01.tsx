// Sahne 1: iki yemek kaşığı limon suyu → 12 mg C vitamini, günlük ihtiyacın beşte birinden az.
import React from "react";
import { Baslik, Etiket, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOlcu = K(0, "two tablespoons"), tMg = K(0, "12"), tBes = K(0, "under a fifth");
  const aB = eout(ilerle(t, tBes, 0.5));
  const dolu = eout(ilerle(t, tBes + 0.2, 0.9)) * 0.8; // beşte birin altı (şematik)
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        {/* görseldeki dikey kâğıt izi örtülür */}
        <div style={{ position: "absolute", left: 1065, top: 0, width: 855, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 70px, ${kagit(1)})` }} />
        <Etiket t={t} bas={tOlcu} capa={[740, 820]} konum={[1000, 885]} metin="2 TABLESPOONS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "lemon water")} metin="LEMON WATER" x={1470} y={210} boyut={112} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={tMg} vurgu="12 mg" not="vitamin C in 2 tablespoons of juice" x={1470} y={320} genislik={480} boyut={140} />
      <div style={{ position: "absolute", left: 1210, top: 670, width: 520, opacity: aB, display: "flex", gap: 10 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ flex: 1, height: 62, borderRadius: 10, border: `4px solid ${RENK.lacivert}`, background: "#FCF8EC", overflow: "hidden" }}>
            {i === 0 && <div style={{ height: "100%", width: `${dolu * 100}%`, background: RENK.altin }} />}
          </div>
        ))}
      </div>
      <Not t={t} bas={tBes + 0.3} metin="Under 1/5 of a day's need" x={1470} y={760} hiza="orta" genislik={600} boyut={38} agirlik={800} />
      <KaynakEtiketi t={t} bas={tMg} metin={s.meta.etiket!} />
    </>
  );
};

export default S01;
