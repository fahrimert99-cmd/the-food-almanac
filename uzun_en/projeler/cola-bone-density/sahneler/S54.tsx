// Sahne 54 — BEŞ: kemik yoğunluğu taraması (USPSTF).
import React from "react";
import { Baslik, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sn, an] = pop(t, 0.05, 0.5);
  const tGenc = K(2, "some younger"), pk = eout(ilerle(t, tGenc, 0.5));
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])} />
      <KaynakEtiketi t={t} bas={K(2, "US Preventive")} metin={s.meta.etiket ?? ""} />
      <div style={{ position: "absolute", left: 1540, top: 110, transform: `translateX(-50%) scale(${sn})`, opacity: an }}>
        <Hap metin="STEP FIVE" renk={RENK.altin} />
      </div>
      <Baslik t={t} bas={K(1, "bone density")} metin="BONE SCAN" x={1540} y={260} boyut={116} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "65")} vurgu="65+" not="recommended for all women" x={1540} y={350} genislik={500} boyut={130} />
      {pk > 0 && (
        <div style={{ position: "absolute", left: 1270, top: 650, width: 540, height: 230, opacity: pk,
          transform: `translateY(${(1 - pk) * 20}px)`, background: "#FCF8EC", border: `4px solid ${RENK.yesil}`, borderRadius: 26,
          boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }} />
      )}
      <Not t={t} bas={tGenc} metin="ALSO SOME YOUNGER WOMEN" x={1540} y={675} boyut={30} hiza="orta" genislik={520} agirlik={800} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "after menopause")} metin="after menopause" x={1540} y={740} boyut={38} hiza="orta" genislik={500} />
      <Not t={t} bas={K(2, "higher risk")} metin="who are at higher risk" x={1540} y={800} boyut={38} hiza="orta" genislik={500} />
    </>
  );
};

export default S54;
