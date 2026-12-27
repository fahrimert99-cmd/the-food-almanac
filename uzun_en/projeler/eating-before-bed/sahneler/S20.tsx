// Sahne 20 — İspanya denemesi: 845 yetişkin, iki akşam standart şekerli içecek.
import React from "react";
import { AdimAkisi, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Spain"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [110, 60, 1720])}>
        <Etiket t={t} bas={K(1, "standard sugar solution")} capa={[480, 640]} konum={[560, 870]} metin="SAME SUGAR DRINK" renk={RENK.altin} boyut={32} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 960, top: 82, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="TRIAL IN SPAIN" renk={RENK.mercan} boyut={32} />
      </div>
      <VurguRozet t={t} bas={K(0, "845")} vurgu="845" not="adults who tended to eat late" x={960} y={156} genislik={470} boyut={100} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1000, top: 0 }}>
        <AdimAkisi t={t} x={290} y={870} boyut={32} numarali={false} adimlar={[
          { bas: K(1, "two different"), metin: "EVENING 1", renk: RENK.koyuYesil },
          { bas: K(1, "evenings"), metin: "EVENING 2", renk: RENK.altin },
        ]} />
      </div>
    </>
  );
};

export default S20;
