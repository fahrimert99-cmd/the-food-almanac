// Sahne 40 — greyfurt ile nar karşılaştırması (13 gönüllülük test).
import React from "react";
import { ANTON, Baslik, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tNar = K(2, "Pomegranate juice");
  const satir = (bas: number, ust: string, alt: string, renk: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1270, top: y, width: 570, opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik,
        border: `4px solid ${renk}`, borderRadius: 26, padding: "14px 0 18px", textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 56, lineHeight: 1.2, color: renk }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 10, 1890], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "grapefruit juice")} capa={[400, 420]} konum={[330, 190]} metin="GRAPEFRUIT" renk={RENK.mercan} />
        <Etiket t={t} bas={tNar} capa={[830, 420]} konum={[900, 190]} metin="POMEGRANATE" renk={RENK.yesil} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "In a study")} />}
      <Baslik t={t} bas={K(0, "change how")} bitis={K(1, "In a study") - 0.2} metin="SOME DRUGS" x={1555} y={430} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "drugs work")} bitis={K(1, "In a study") - 0.2} metin="grapefruit juice can change how they work" x={1555} y={500} genislik={520} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "13")} bitis={K(1, "grapefruit juice") - 0.1} vurgu="13" not="healthy volunteers" x={1555} y={340} genislik={420} boyut={150} />
      {satir(K(1, "raised levels"), "GRAPEFRUIT JUICE", "↑ DRUG LEVELS", RENK.mercan, 250)}
      {satir(K(2, "did not"), "POMEGRANATE JUICE", "NO RISE", RENK.yesil, 430)}
      {m.baslik && <BaslikBlok t={t} bas={K(2, "did not") + 0.15} satirlar={m.baslik.satirlar} x={1555} y={690} boyut={82} hiza="orta" />}
      {m.baslik?.not && <Not t={t} bas={K(2, "not.") + 0.15} metin={m.baslik.not} x={1555} y={832} boyut={32} hiza="orta" />}
    </>
  );
};

export default S40;
