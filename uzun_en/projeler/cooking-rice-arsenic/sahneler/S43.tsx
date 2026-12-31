// Sahne 43 — 1. adım: 1 bardak pirince 4 bardak taze su, kaynat, pirinci ekle, 5 dakika.
import React from "react";
import { Baslik, Etiket, Hap, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Bardak: React.FC<{ t: number; bas: number; x: number; y: number; renk: string }> = ({ t, bas, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.45);
  const dolu = eout(ilerle(t, bas + 0.1, 0.6));
  return (
    <svg width={100} height={130} style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})`, overflow: "visible" }}>
      <path d="M8 10 L20 122 L80 122 L92 10 Z" fill="#FCF8EC" />
      <rect x={20} y={118 - 84 * dolu} width={60} height={84 * dolu} fill={renk} />
      <path d="M8 10 L20 122 L80 122 L92 10" fill="none" stroke={RENK.murekkep} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tCup = K(1, "each cup"), tSu = K(1, "four cups"), tBes = K(2, "five minutes");
  const [sc, al] = pop(t, 0.05, 0.45);
  const aEt = eout(ilerle(t, tCup, 0.5));
  const aSu = eout(ilerle(t, tSu, 0.5));
  const etiket: React.CSSProperties = { position: "absolute", top: 455, textAlign: "center", fontFamily: INTER, fontWeight: 800,
    fontSize: 28, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" };
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(3, "roomy saucepan")} capa={[770, 800]} konum={[1240, 800]} metin="ROOMY SAUCEPAN" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 1100, top: 130, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%" }}>
        <Hap metin="STEP 1" renk={RENK.altin} boyut={34} />
      </div>
      {/* ölçü: 1 bardak pirinç + 4 bardak su */}
      <Bardak t={t} bas={tCup} x={1100} y={310} renk="#E5D3A6" />
      <div style={{ ...etiket, left: 1080, width: 140, opacity: aEt }}>1 CUP RICE</div>
      <div style={{ position: "absolute", left: 1232, top: 325, opacity: aSu, fontFamily: INTER, fontWeight: 800, fontSize: 60, color: RENK.altin }}>+</div>
      {[0, 1, 2, 3].map((i) => <Bardak key={i} t={t} bas={tSu + i * 0.18} x={1300 + i * 128} y={310} renk="#9CC3D9" />)}
      <div style={{ ...etiket, left: 1300, width: 484, opacity: aSu }}>4 CUPS FRESH WATER</div>
      <Baslik t={t} bas={K(2, "boil it") } metin={b?.satirlar[0] ?? "BOIL"} x={1100} y={600} boyut={130} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={tBes} vurgu={b?.vurgu ?? "5 MIN"} x={1640} y={520} boyut={96} genislik={340} />
      <Not t={t} bas={tSu} metin={b?.not ?? ""} x={1100} y={215} boyut={36} agirlik={800} />
    </>
  );
};

export default S43;
