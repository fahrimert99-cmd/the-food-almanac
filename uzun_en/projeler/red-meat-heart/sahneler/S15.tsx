import React from "react";
import { INTER, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// 2019 paneli: masadaki et, altta kartlar; alttaki imza karalamaları kadraj dışı
const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, x: number, metin: string, renk: string) => {
    const a = eout(ilerle(t, bas, 0.5)) * sol(t, 1e9);
    return (
      <div style={{ position: "absolute", left: x, top: 790, transform: `translate(-50%, ${(1 - a) * 18}px)`, opacity: a,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 22, padding: "20px 30px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: renk, boxShadow: "0 10px 26px rgba(48,40,34,0.25)" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [70, 10, 1780], [140, 30, 1660])}>
        <Etiket t={t} bas={K(0, "keep eating their usual amounts")} capa={[900, 470]} konum={[960, 200]} metin="KEEP USUAL AMOUNTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "processed meat included")} bitis={K(1, "weak recommendation") - 0.4} capa={[1020, 500]} konum={[960, 730]} metin="PROCESSED MEAT TOO" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2019")} />}
      <VurguRozet t={t} bas={K(0, "international panel")} vurgu="2019" not="international panel" x={250} y={150} genislik={330} boyut={84} />
      {kart(K(1, "weak recommendation"), 390, "WEAK RECOMMENDATION", RENK.lacivert)}
      {kart(K(1, "low-certainty evidence"), 960, "LOW-CERTAINTY EVIDENCE", RENK.lacivert)}
      {kart(K(1, "nutrition experts objected"), 1530, "MANY EXPERTS OBJECTED", RENK.mercan)}
    </>
  );
};
export default S15;
