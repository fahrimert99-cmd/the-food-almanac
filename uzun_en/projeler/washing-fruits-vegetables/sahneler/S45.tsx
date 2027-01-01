// Sahne 45 — CDC: 65 yaş üstü gıdadan hastalanmaya ve ağır geçirmeye daha yatkın.
import React from "react";
import { ANTON, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; x: number; y: number; ust: string; ana: string; renk: string; bitis?: number; boyut?: number }> = ({
  t, bas, x, y, ust, ana, renk, bitis = 1e9, boyut = 60,
}) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 380, opacity: al * sol(t, bitis), transform: `scale(${sc})`,
      textAlign: "center", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "12px 10px 16px",
      boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: boyut, lineHeight: "72px", whiteSpace: "nowrap", color: renk }}>{ana}</div>
    </div>
  );
};

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 50, 1740])} />
      <VurguRozet t={t} bas={K(0, "65")} bitis={b1} vurgu="65+" not="adults 65 and older" x={240} y={170} boyut={130} genislik={380}
        renk={RENK.koyuYesil} />
      <Kart t={t} bas={K(0, "more likely to get")} bitis={b1} x={1465} y={150} ust="MORE LIKELY TO" ana="GET SICK" renk={RENK.altin} />
      <Kart t={t} bas={K(0, "serious")} bitis={b1} x={1465} y={340} boyut={50} ust="MORE LIKELY" ana="SERIOUS ILLNESS" renk={RENK.mercan} />
      <Kart t={t} bas={K(1, "same care")} x={50} y={180} ust="THE SAME CARE" ana="MAKES SENSE" renk={RENK.koyuYesil} />
      <Kart t={t} bas={K(1, "early")} x={1465} y={180} ust="ALSO IN YOUR" ana="EARLY 60s" renk={RENK.altin} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S45;
