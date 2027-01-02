// Sahne 11 — 2006 EPA programı, 2015 hedefi.
import React from "react";
import { Baslik, Ikon, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2006 = K(1, "2006"), tEpa = K(1, "Environmental"), tSekiz = K(1, "eight major"), tPhase = K(1, "phase");
  const tMet = K(2, "met the goal"), t2015 = K(2, "2015");
  const pCizgi = eout(ilerle(t, t2006 + 0.3, t2015 - t2006 - 0.3));
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1780])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tEpa} />}
      <Baslik t={t} bas={0.5} bitis={tPhase - 0.2} metin="WHAT CHANGED" x={1520} y={190} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tPhase} metin="PHASED OUT" x={1520} y={190} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      {/* zaman çizgisi 2006 → 2015 */}
      <div style={{ position: "absolute", left: 1326, top: 370, width: 8, height: 300 * pCizgi, background: RENK.altin }} />
      <Ikon t={t} bas={t2006} ad="saat" x={1330} y={370} boyut={76} zemin={RENK.lacivert} />
      <Baslik t={t} bas={t2006} metin="2006" x={1390} y={370} boyut={70} renk={RENK.lacivert} />
      <Not t={t} bas={tEpa} metin="EPA asks" x={1390} y={420} boyut={32} />
      <Not t={t} bas={tSekiz} metin="8 major manufacturers" x={1390} y={464} boyut={32} agirlik={800} />
      <Not t={t} bas={tMet} metin="Companies report: goal met" x={1390} y={560} boyut={30} genislik={480} />
      <Ikon t={t} bas={tMet} ad="onay" x={1330} y={580} boyut={64} />
      <VurguRozet t={t} bas={t2015} vurgu="2015" not="target year for companies in the program" x={1520} y={690} genislik={460} />
    </>
  );
};

export default S11;
