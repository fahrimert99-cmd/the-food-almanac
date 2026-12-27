// Sahne 52 — 4. adım: etikette günlük değer yüzdesi.
import React from "react";
import { ANTON, BaslikBlok, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı hap (x, y = merkez)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number; renk: string }> = ({
  t, bas, bitis = 1e9, metin, x, y, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(2, "Five percent") - 0.3, 0.5));
  const kutular = [
    { bas: K(2, "Five percent"), sayi: "5%", not: "or less", ad: "LOW", adBas: K(2, "is low"), renk: RENK.yesil, x: 1280 },
    { bas: K(2, "20 percent"), sayi: "20%", not: "or more", ad: "HIGH", adBas: K(2, "is high"), renk: RENK.mercan, x: 1660 },
  ];
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1820])} />
      <BaslikBlok t={t} bas={K(1, "Check")} satirlar={s.meta.baslik!.satirlar} x={1470} y={220} boyut={108} hiza="orta" />
      <div style={{ position: "absolute", left: 1470, top: 440, transform: "translateX(-50%)", opacity: a, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.lacivert }}>% DAILY VALUE</div>
      {kutular.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.55);
        const [sc2, al2] = pop(t, k.adBas, 0.45);
        return (
          <div key={k.sayi} style={{ position: "absolute", left: k.x, top: 500, width: 340, transform: `translateX(-50%) scale(${sc})`,
            opacity: al, textAlign: "center", background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 26, padding: "10px 0 22px",
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 130, lineHeight: 1.1, color: k.renk }}>{k.sayi}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{k.not}</div>
            <div style={{ margin: "14px auto 0", width: 200, borderRadius: 999, background: k.renk, color: "#fff", fontFamily: ANTON,
              fontSize: 48, lineHeight: 1.4, opacity: al2, transform: `scale(${sc2})` }}>{k.ad}</div>
          </div>
        );
      })}
      <ZHap t={t} bas={K(3, "sodium")} metin="SODIUM" x={1280} y={880} renk={RENK.altin} />
      <ZHap t={t} bas={K(3, "saturated fat")} metin="SATURATED FAT" x={1640} y={880} renk={RENK.altin} />
    </>
  );
};

export default S52;
