// Sahne 52 — önerilmeyen gruplar, gözetim ve alerji.
import React from "react";
import { Baslik, Etiket, Ikon, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; w: number; ust: string; alt?: string; renk: string }> =
  ({ t, bas, bitis = 1e9, x, y, w, ust, alt, renk }) => {
    const p = eout(ilerle(t, bas, 0.45));
    const a = p * sol(t, bitis);
    if (a <= 0) return null;
    return (
      <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, opacity: a, transform: `translateY(${(1 - p) * 18}px)`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "18px 8px", textAlign: "center",
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontSize: 34 }}>{ust}</div>
        {alt && <div style={{ fontSize: 26, color: renk, marginTop: 4 }}>{alt}</div>}
      </div>
    );
  };

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.25;
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1840])}>
        <Etiket t={t} bas={K(0, "It")} capa={[1370, 610]} konum={[1700, 880]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "not recommended")} bitis={gec} metin="NOT RECOMMENDED" x={960} y={155} boyut={104} hiza="orta" renk={RENK.mercan} />
      <Kutu t={t} bas={K(0, "hormone")} bitis={gec} x={460} y={265} w={520} ust="HORMONE-SENSITIVE" alt="TUMORS" renk={RENK.mercan} />
      <Kutu t={t} bas={K(0, "pregnancy")} bitis={gec} x={1010} y={265} w={460} ust="PREGNANCY" renk={RENK.mercan} />
      <Kutu t={t} bas={K(0, "breastfeeding")} bitis={gec} x={1520} y={265} w={460} ust="BREASTFEEDING" renk={RENK.mercan} />
      <Baslik t={t} bas={c[1].bas} metin="USE WITH CARE" x={960} y={155} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Kutu t={t} bas={K(1, "Older")} x={600} y={265} w={620} ust="OLDER OR FRAIL ADULTS" alt="with medical supervision" renk={RENK.altin} />
      <Kutu t={t} bas={K(1, "serious allergy")} x={1320} y={265} w={620} ust="SERIOUS ALLERGY" alt="rare but possible" renk={RENK.altin} />
      <Ikon t={t} bas={K(0, "not recommended") + 0.2} bitis={gec} ad="carpi" x={360} y={155} zemin={RENK.mercan} />
    </>
  );
};

export default S52;
