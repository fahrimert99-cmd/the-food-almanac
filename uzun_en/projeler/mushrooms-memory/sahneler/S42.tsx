// Sahne 42 — NCCIH: takviyelerin demansı önlediğine dair doğrudan kanıt yok.
import React from "react";
import { ANTON, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = (bas: number, metin: string, top: number, boyut = 30, renk: string = RENK.lacivert) => {
    const a = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 840, width: 272, top, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 800, fontSize: boyut, lineHeight: 1.2, color: renk, transform: `translateY(${(1 - a) * 12}px)` }}>{metin}</div>
    );
  };
  const [sc, al] = pop(t, K(0, "lacking"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [90, 50, 1740])}>
        {/* sütunların arasındaki boş alan yazı yüzeyi */}
        {satir(K(0, "center"), "NIH CENTER", 400, 34, RENK.altin)}
        {satir(K(0, "direct evidence"), "DIRECT EVIDENCE", 470, 29)}
        {satir(K(0, "supplements"), "that supplements", 530, 28)}
        {satir(K(0, "prevent dementia"), "can prevent dementia", 568, 25)}
        <div style={{ position: "absolute", left: 848, width: 256, top: 640, textAlign: "center", opacity: al,
          transform: `scale(${sc}) rotate(-4deg)`, fontFamily: ANTON, fontSize: 66, color: RENK.mercan,
          border: `6px solid ${RENK.mercan}`, borderRadius: 18, boxSizing: "border-box", lineHeight: 1.35 }}>LACKING</div>
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S42;
