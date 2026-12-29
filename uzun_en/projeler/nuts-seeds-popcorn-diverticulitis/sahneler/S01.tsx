// Sahne 1 — patlamış mısır kuralı: soru, erkek çalışması, –%28.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu, kelimeZamani, sayac, sol } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tStudy = K(1, "In a study");
  const tMen = K(1, "47,228");
  const tTwice = K(1, "twice a week");
  const t28 = K(1, "28 percent");
  const tRare = K(1, "than rare eaters");
  const pMen = eout(ilerle(t, tMen, 0.4)) * sol(t, tTwice - 0.35);
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        {/* görselin sağ kenarındaki keskin geçiş yumuşatılır */}
        <div style={{ position: "absolute", left: 900, top: 0, width: 320, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 19%, ${kagit(1)} 85%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "popcorn")} bitis={tStudy} capa={[480, 330]} konum={[1140, 640]} metin="POPCORN" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} renk={RENK.lacivert} bas={K(0, "Gave up")} bitis={tStudy - 0.1} metin="GAVE UP" x={1440} y={300} boyut={110} hiza="orta" />
      <Baslik t={t} bas={K(0, "popcorn")} bitis={tStudy - 0.1} metin="POPCORN?" x={1440} y={425} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      {pMen > 0 && (
        <div style={{ opacity: pMen }}>
          <Baslik t={t} renk={RENK.lacivert} bas={tMen} metin={Number(sayac(t, tMen, 47228, 0.9)).toLocaleString("en-US")} x={1440} y={380} boyut={170} hiza="orta" />
          <Not t={t} bas={K(1, "men")} metin="MEN IN THE STUDY" x={1440} y={500} boyut={36} agirlik={800} hiza="orta" genislik={700} />
        </div>
      )}
      <Baslik t={t} renk={RENK.lacivert} bas={tTwice - 0.25} metin="POPCORN" x={1440} y={185} boyut={96} hiza="orta" />
      <Baslik t={t} bas={tTwice} metin="TWICE A WEEK" x={1440} y={300} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={t28} vurgu="–28%" not="diverticulitis risk in men" x={1440} y={420} genislik={520} boyut={180} />
      <Not t={t} bas={tRare} metin="vs rare eaters" x={1440} y={760} boyut={44} agirlik={800} hiza="orta" genislik={600} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={tStudy} />
    </>
  );
};

export default S01;
