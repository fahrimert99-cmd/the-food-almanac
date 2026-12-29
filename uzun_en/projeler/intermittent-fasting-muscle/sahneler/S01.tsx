// Sahne 1 — kanca: 4 haftalık çalışmada yaşlı erkekler ~2 lb yağsız doku kaybetti.
import React from "react";
import { AltSis, Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop, Hap } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bit = c[1].bas - 0.2;
  const [s4, a4] = pop(t, K(1, "four week"), 0.5);
  const [sg, ag] = pop(t, K(1, "every other day"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 8, 1830])}>
        {/* ahşabın sert sağ kenarı kâğıda yumuşakça geçer */}
        <div style={{ position: "absolute", left: 900, top: 0, width: 1020, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 184px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "fasting")} bitis={bit} capa={[850, 70]} konum={[1150, 170]} metin="FASTING" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "muscle")} bitis={bit} capa={[200, 140]} konum={[300, 330]} metin="MUSCLE" renk={RENK.mercan} />
      </Kamera>
      <AltSis a={0.6} yukseklik={140} />
      <Baslik t={t} bas={K(0, "can fasting")} bitis={bit} metin="CAN FASTING" x={1480} y={470} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "cost you")} bitis={bit} metin="COST MUSCLE?" x={1480} y={590} boyut={104} hiza="orta" renk={RENK.mercan} />

      <div style={{ position: "absolute", left: 1480, top: 230, transform: `translate(-50%,0) scale(${s4})`, opacity: a4 }}>
        <Hap metin="FOUR-WEEK TRIAL" renk={RENK.altin} boyut={32} />
      </div>
      <Baslik t={t} bas={K(1, "older men")} metin="OLDER MEN" x={1480} y={390} boyut={118} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 1480, top: 478, transform: `translate(-50%,0) scale(${sg})`, opacity: ag }}>
        <Hap metin="FASTING EVERY OTHER DAY" renk={RENK.mercan} boyut={28} />
      </div>
      <VurguRozet t={t} bas={K(1, "two pounds")} vurgu="–2 LB" not="lean tissue in four weeks" x={1480} y={600} genislik={470} boyut={140} renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "four week")} y={880} />}
    </>
  );
};

export default S01;
