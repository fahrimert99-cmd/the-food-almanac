import React from "react";
import { Etiket, INTER, ANTON, Kamera, kameraYolu, kelimeZamani, RENK, SP, eout, ilerle, sol, Baslik, Not } from "../kutuphane";

const kart: React.CSSProperties = { position: "absolute", background: "#FCF8EC", borderRadius: 26,
  boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert };
// Sahne 19 — nitrit → nitrozaminler; Avrupa'nın 2017 ve 2023 değerlendirmesi.
const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gir = (b: number, bitis = 1e9) => eout(ilerle(t, b, 0.45)) * sol(t, bitis);
  const b = s.meta.baslik!;
  const satir = (y: number, yil: string, kim: string, sonuc: string, renk: string, bYil: number, bSonuc: number) => (
    <div style={{ ...kart, left: 1080, top: y, width: 790, height: 190, opacity: gir(bYil), borderLeft: `14px solid ${renk}`,
      transform: `translateX(${(1 - gir(bYil)) * 30}px)` }}>
      <div style={{ position: "absolute", left: 32, top: 40, fontFamily: ANTON, fontWeight: 400, fontSize: 82, color: renk }}>{yil}</div>
      <div style={{ position: "absolute", left: 250, top: 30, fontSize: 28, fontWeight: 600 }}>{kim}</div>
      <div style={{ position: "absolute", left: 250, top: 88, fontFamily: ANTON, fontWeight: 400, fontSize: 60, color: renk,
        opacity: gir(bSonuc) }}>{sonuc}</div>
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1780])}>
        <Etiket t={t} bas={K(0, "nitrite")} metin="NITRITE IN MEAT" capa={[640, 700]} konum={[1150, 840]} renk={RENK.koyuYesil} bitis={K(2, "In 2017") - 0.2} />
      </Kamera>
      <div style={{ opacity: sol(t, K(2, "In 2017") - 0.2) }}>
        <Not t={t} bas={K(1, "contribute")} metin="can contribute to compounds called" x={1430} y={250} hiza="orta" genislik={800} />
        <Baslik t={t} bas={K(1, "nitrosamines")} metin={b.satirlar[0]} x={1430} y={390} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
        <div style={{ ...kart, left: 1180, top: 500, width: 500, padding: "18px 0", textAlign: "center", fontSize: 36,
          color: RENK.mercan, border: `4px solid ${RENK.mercan}`, opacity: gir(K(1, "some of those")) }}>{b.not}</div>
      </div>
      <Baslik t={t} bas={K(2, "In 2017")} metin="EUROPEAN REGULATORS" x={1520} y={235} boyut={66} hiza="orta" renk={RENK.lacivert} />
      {satir(300, "2017", "Nitrosamines from allowed additives", "LOW CONCERN", RENK.yesil, K(2, "2017"), K(2, "low concern"))}
      {satir(530, "2023", "Total nitrosamines in food", "HEALTH CONCERN", RENK.mercan, K(2, "2023"), K(2, "health concern"))}
    </>
  );
};
export default S19;
