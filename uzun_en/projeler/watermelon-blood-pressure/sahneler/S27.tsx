// Sahne 27
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, kameraYolu, RENK, SP, eout, ilerle, kelimeZamani, sol, Ikon, Not } from "../kutuphane";

// sağ sütun bilgi kartı
const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; w: number; renk: string; ust: string; ana: string; bitis?: number; boyut?: number }> = ({
  t, bas, x, y, w, renk, ust, ana, bitis = 1e9, boyut = 54,
}) => {
  const p = eout(ilerle(t, bas, 0.5));
  const a = p * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", opacity: a, transform: `translateX(${(1 - p) * 30}px)`,
      background: "#FCF8EC", borderLeft: `12px solid ${renk}`, borderRadius: 18, padding: "16px 26px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 25, letterSpacing: 2, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: boyut, lineHeight: 1.15, color: renk }}>{ana}</div>
    </div>
  );
};

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const yok = K(0, "did not");
  const seker = K(1, "Fasting");
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "pressure")} capa={[1080, 730]} konum={[1030, 540]} metin="PRESSURE" renk={RENK.lacivert} bitis={seker} />
        <Etiket t={t} bas={K(1, "blood sugar")} capa={[810, 720]} konum={[960, 480]} metin="GLUCOSE METER" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={yok} satirlar={s.meta.baslik!.satirlar} x={1570} y={160} boyut={98} hiza="orta" />
      <Kutu t={t} bas={K(0, "blood vessel")} x={1240} y={360} w={550} renk={RENK.lacivert} ust="MEASURES OF" ana="VESSEL HEALTH" />
      <Kutu t={t} bas={K(0, "round-the-clock")} x={1240} y={500} w={550} renk={RENK.lacivert} ust="INCLUDING" ana="24-HOUR PRESSURE" />
      <Ikon t={t} bas={yok} ad="carpi" x={1830} y={420} boyut={76} zemin={RENK.mercan} />
      <Ikon t={t} bas={yok + 0.15} ad="carpi" x={1830} y={560} boyut={76} zemin={RENK.mercan} />
      <Kutu t={t} bas={K(1, "rose")} x={1290} y={680} w={590} renk={RENK.mercan} ust="FASTING BLOOD SUGAR" ana="ROSE SLIGHTLY ↑" />
      <Not t={t} bas={K(1, "too small")} metin="Judged too small to matter for these healthy women" x={1310} y={830} boyut={30} genislik={560} />
    </>
  );
};
export default S27;
