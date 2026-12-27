// Sahne 30 — tereyağı uzun vadede: 221.054 kişi, 33 yıl, en çok tereyağı yiyenlerde %15 daha yüksek ölüm oranı.
import React from "react";
import { ANTON, Baslik, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu,
  kelimeZamani, sol } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYag = K(0, "butter"), tKisi = K(1, "221,054"), tSaglik = K(1, "health professionals"), tYil = K(1, "33");
  const t15 = K(2, "15 percent"), tAz = K(2, "those eating the least");
  const pSay = eout(ilerle(t, tKisi, 1.1));
  const aS = eout(ilerle(t, tSaglik, 0.5));
  const aAz = eout(ilerle(t, tAz, 0.5));
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* sağdaki sert görsel kenarını yumuşat */}
        <div style={{ position: "absolute", left: 870, top: 0, width: 130, height: 1080, background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 85%)` }} />
        <Etiket t={t} bas={tYag} capa={[420, 690]} konum={[240, 530]} metin="BUTTER" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} bas={K(1, "A 2025")} />
      <BaslikBlok t={t} bas={0.4} bitis={tKisi - 0.3} satirlar={["BUTTER,", "LONG HAUL?"]} x={1440} y={420} boyut={120} hiza="orta" />
      {t >= tKisi && (
        <div style={{ position: "absolute", left: 1440, top: 130, transform: "translateX(-50%)", textAlign: "center", whiteSpace: "nowrap" }}>
          <div style={{ fontFamily: ANTON, fontSize: 150, lineHeight: 1.1, color: RENK.altin }}>
            {Math.round(221054 * pSay).toLocaleString("en-US")}
          </div>
          <div style={{ opacity: aS, fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: RENK.lacivert }}>
            U.S. HEALTH PROFESSIONALS</div>
        </div>
      )}
      <Baslik t={t} bas={tYil} metin={s.meta.baslik!.satirlar[0]} x={1440} y={430} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tYil + 0.18} metin={s.meta.baslik!.satirlar[1]} x={1440} y={545} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={t15} vurgu="+15%" not="death rate, most butter" x={1440} y={645} genislik={460} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1440, top: 870, transform: "translateX(-50%)", opacity: aAz * sol(t, 99), whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 700, fontSize: 30, color: RENK.lacivert }}>vs. those eating the least</div>
    </>
  );
};

export default S30;
