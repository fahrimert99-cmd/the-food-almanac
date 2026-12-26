// Sahne 17 — aynı kişi, iki dönem: atak öncesi iki gün ve sakin dönemden iki gün; yaş vb. sabit kalır.
import React from "react";
import { ANTON, BaslikBlok, IkonYol, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAtak = K(0, "attack"), tGun = K(0, "two days"), tSakin = K(1, "calm stretches"), tKendi = K(1, "compared with themselves");
  const sabitler = [
    { metin: "AGE", bas: K(2, "age") },
    { metin: "BODY SIZE", bas: K(2, "body size") },
    { metin: "FAMILY HISTORY", bas: K(2, "family history") },
  ];
  const tAyni = K(2, "stay the same");

  const satir = (y: number, ad: string, renk: string, bas: number, gunBas: number) => {
    const [sa, aa] = pop(t, bas, 0.5);
    return (
      <>
        <div style={{ position: "absolute", left: 1090, top: y, width: 340, height: 130, transform: `scale(${sa})`, opacity: aa,
          display: "flex", alignItems: "center", justifyContent: "center", background: renk, color: "#fff", borderRadius: 24,
          fontFamily: ANTON, fontSize: 52, letterSpacing: 1, boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>{ad}</div>
        {[0, 1].map((i) => {
          const [sc, al] = pop(t, gunBas + i * 0.18, 0.45);
          return (
            <div key={i} style={{ position: "absolute", left: 1475 + i * 196, top: y, width: 170, height: 130, transform: `scale(${sc})`,
              opacity: al, boxSizing: "border-box", background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 18, overflow: "hidden",
              textAlign: "center", boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <div style={{ height: 30, background: renk }} />
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, lineHeight: "90px", color: RENK.lacivert }}>DAY {i + 1}</div>
            </div>
          );
        })}
      </>
    );
  };
  const pk = eout(ilerle(t, tKendi, 0.6));

  return (
    <>
      {/* pencere kalemin üstündeki bozuk yazıyı (x>1700) dışarıda bırakır */}
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 40, 1700], [0, 80, 1640])} />
      <Panel a={eout(ilerle(t, 0.15, 0.6))} taraf="sag" genislik={1180} opak={0.97} />
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={1860} y={180} boyut={88} hiza="sag" />
      {satir(390, "ATTACK", RENK.mercan, tAtak, tGun)}
      {satir(560, "CALM", RENK.yesil, tSakin, tSakin + 0.45)}
      <div style={{ position: "absolute", left: 1090, width: 756, top: 718, opacity: pk, transform: `translateY(${(1 - pk) * 12}px)`,
        borderTop: `5px solid ${RENK.altin}`, paddingTop: 14, textAlign: "center", fontFamily: ANTON, fontSize: 46, color: RENK.lacivert }}>
        SAME PERSON, COMPARED
      </div>
      <div style={{ position: "absolute", left: 1060, width: 816, top: 826, display: "flex", justifyContent: "center", gap: 12 }}>
        {sabitler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.45);
          const onay = eout(ilerle(t, tAyni, 0.4));
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap",
              background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "12px 20px",
              fontFamily: INTER, fontWeight: 800, fontSize: 25, color: RENK.murekkep }}>
              <span style={{ display: "flex", opacity: 0.25 + 0.75 * onay }}><IkonYol ad="onay" boyut={28} renk={RENK.yesil} kalinlik={8} /></span>
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S17;
