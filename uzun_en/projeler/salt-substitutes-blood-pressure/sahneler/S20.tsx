// Sahne 20 — bakım evlerinde ikinci deneme: ortak mutfak.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, metin: string, x: number, y: number, renk: string, bitis: number, boyut = 36) => {
    const [sc, al] = pop(t, bas, 0.5);
    const a = al * sol(t, bitis);
    if (a <= 0) return null;
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "12px 34px", fontFamily: INTER,
        fontWeight: 800, fontSize: boyut, letterSpacing: 2, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.22)" }}>{metin}</div>
    );
  };
  const b1 = K(1, "Their") - 0.1, b2 = K(2, "So") - 0.1;
  const tOrtak = K(2, "shared");
  const [so, ao] = pop(t, tOrtak, 0.6);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [100, 60, 1730])}>
        <Etiket t={t} bas={K(1, "salt substitute")} bitis={b2} capa={[1207, 650]} konum={[960, 830]} metin="THE KITCHEN SALT" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "48")} bitis={b1} vurgu="48" not="elderly care homes, China" x={560} y={140} genislik={420} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "1,612")} bitis={b1} vurgu="1,612" not="residents" x={1360} y={140} genislik={420} renk={RENK.yesil} />
      {hap(K(0, "55"), "AGED 55 AND OLDER", 960, 390, RENK.altin, b1)}
      {hap(K(1, "salt substitute"), "SALT SUBSTITUTE", 620, 180, RENK.yesil, b2)}
      {hap(K(1, "or usual"), "OR", 960, 180, RENK.gri, b2)}
      {hap(K(1, "usual salt"), "USUAL SALT", 1260, 180, RENK.mercan, b2)}
      {hap(K(1, "two"), "FOR 2 YEARS", 960, 300, RENK.altin, b2)}
      {hap(K(2, "older"), "OLDER PEOPLE", 960, 140, RENK.altin, 1e9)}
      {ao > 0 && (
        <div style={{ position: "absolute", left: 960, top: 240, transform: `translate(-50%, 0) scale(${so})`, opacity: ao, whiteSpace: "nowrap",
          background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "6px 48px 14px", fontFamily: ANTON,
          fontSize: 92, color: RENK.koyuYesil, boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>SHARED KITCHENS</div>
      )}
    </>
  );
};

export default S20;
