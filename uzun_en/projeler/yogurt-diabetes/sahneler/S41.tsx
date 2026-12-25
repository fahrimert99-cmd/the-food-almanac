import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Sahne 41 — aşırı yorumlama uyarısı: Yunan yoğurdu ile diğerleri terazide.
const Pul: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
      fontWeight: 800, fontSize: boyut, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(1, "Greek yogurt")} capa={[600, 500]} konum={[270, 370]} metin="GREEK YOGURT" renk={RENK.koyuYesil} boyut={32} />
        <Etiket t={t} bas={K(1, "other kinds")} capa={[1330, 510]} konum={[1650, 370]} metin="OTHER KINDS" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "don't overread")} metin="DON'T OVERREAD" x={80} y={150} boyut={68} renk={RENK.lacivert} />
      <Pul t={t} bas={K(1, "more than")} x={1570} y={780} metin="EXTRA BENEFIT: NOT SHOWN" renk={RENK.mercan} />
    </>
  );
};

export default S41;
