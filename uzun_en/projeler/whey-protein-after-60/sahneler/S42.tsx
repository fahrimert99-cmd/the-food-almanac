// Sahne 42 — böbrek hastalığı: diyaliz durumuna göre protein.
import React from "react";
import { Baslik, INTER, KaynakEtiketi, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; bitis?: number; y: number; ust: string; alt: string; renk: string }> = ({
  t, bas, bitis = 1e9, y, ust, alt, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1320, top: y, width: 540, boxSizing: "border-box", padding: "16px 20px", textAlign: "center",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, opacity: a, transform: `scale(${sc})`,
      boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800 }}>
      <div style={{ fontSize: 26, letterSpacing: 1.5, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontSize: 38, color: renk, marginTop: 6 }}>{alt}</div>
    </div>
  );
};

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const ikinci = s.cumleler[2].bas - 0.3;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={720} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "Kidney disease")} metin={b.satirlar[0]} x={1590} y={200} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "different")} metin={b.satirlar[1]} x={1590} y={300} boyut={92} renk={RENK.mercan} hiza="orta" />
      <Kutu t={t} bas={K(1, "extra protein")} bitis={ikinci} y={460} ust="EXTRA PROTEIN" alt="MAY SPEED PROGRESSION" renk={RENK.mercan} />
      <Kutu t={t} bas={K(2, "stage 3")} y={420} ust="STAGE 3–5, NO DIALYSIS" alt={t >= K(2, "eat less") ? "OFTEN: LESS PROTEIN" : "\u00a0"} renk={RENK.altin} />
      <Kutu t={t} bas={K(2, "people on dialysis")} y={620} ust="ON DIALYSIS" alt={t >= K(2, "need more") ? "OFTEN NEED MORE" : "\u00a0"} renk={RENK.koyuYesil} />
    </>
  );
};

export default S42;
