// Sahne 35 — 2010 pilot çalışması: ortada iki bardak, yanlarda çalışma ayrıntıları.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; children: React.ReactNode; renk?: string }> = ({
  t, bas, x, y, children, renk = RENK.lacivert,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x - 180, top: y, width: 360, boxSizing: "border-box", textAlign: "center", opacity: al,
      transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 10px",
      fontFamily: INTER, fontWeight: 800, fontSize: 30, lineHeight: 1.3, color: RENK.lacivert }}>{children}</div>
  );
};

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(0, "tart cherry")} capa={[820, 600]} konum={[280, 700]} metin="CHERRY + APPLE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "placebo")} capa={[1050, 600]} konum={[1640, 700]} metin="PLACEBO DRINK" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "2010 pilot")} metin="2010 PILOT" x={225} y={210} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "15")} vurgu="15" not="older adults with insomnia" x={225} y={290} genislik={360} boyut={120} />
      <Kutu t={t} bas={K(0, "morning")} x={1695} y={200}>MORNING<br />+ EVENING</Kutu>
      <Kutu t={t} bas={K(0, "two weeks")} x={1695} y={370} renk={RENK.altin}>TWO WEEKS<br />EACH</Kutu>
      <Kutu t={t} bas={K(1, "Everyone tried both")} x={225} y={820} renk={RENK.yesil}>EVERYONE<br />TRIED BOTH</Kutu>
      <Kutu t={t} bas={K(1, "neither")} x={1695} y={820} renk={RENK.yesil}>NEITHER SIDE<br />KNEW WHICH</Kutu>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S35;
