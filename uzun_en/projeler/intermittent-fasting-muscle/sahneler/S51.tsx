// Sahne 51 — 65 yaş ve üstü risk faktörü; bakım ekibiyle planla.
import React from "react";
import { AdimAkisi, Etiket, Kamera, KaynakEtiketi, VurguRozet, Baslik, RENK, SP, kagit, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas;
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        {/* saat kadranındaki sahte marka yazısı örtülür */}
        <div style={{ position: "absolute", left: 1652, top: 841, width: 66, height: 28, borderRadius: "50%",
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, #fbfaf6 0%, #fbfaf6 70%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} renk={RENK.lacivert} bas={K(1, "meal timing")} metin="MEAL TIMING" capa={[1675, 945]} konum={[1420, 900]} />
        <Etiket t={t} renk={RENK.lacivert} bas={K(1, "care team")} metin="CARE TEAM" capa={[470, 530]} konum={[800, 190]} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <div style={{ opacity: sol(t, t2 - 0.2) }}>
        <VurguRozet t={t} bas={K(0, "65")} vurgu="65+" not="is itself a risk factor" x={835} y={420} genislik={350} boyut={150} renk={RENK.mercan} />
        <Baslik t={t} renk={RENK.lacivert} bas={K(0, "low blood sugar")} metin="LOW BLOOD SUGAR" x={835} y={740} boyut={48} hiza="orta" />
      </div>
      <AdimAkisi t={t} x={840} y={580} boyut={24} numarali={false} adimlar={[
        { bas: K(1, "plan"), metin: "PLAN", renk: RENK.altin },
        { bas: K(1, "care team"), metin: "WITH YOUR TEAM", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S51;
