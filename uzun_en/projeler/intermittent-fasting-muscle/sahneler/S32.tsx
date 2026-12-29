// Sahne 32 — karşılaştırma grubu yok: değişim oruçtan mı, çalışmaya katılmaktan mı bilinemez.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, RENK, SP, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kutu = (bas: number, y: number, metin: string, renk: string, kesikli = false, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1150, top: y, width: 700, height: 110, boxSizing: "border-box", borderRadius: 24,
        border: `4px ${kesikli ? "dashed" : "solid"} ${renk}`, background: RENK.kagitAcik, transform: `scale(${sc})`, opacity: al * sol(t, bitis),
        display: "flex", alignItems: "center", paddingLeft: 36, fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 1.5,
        color: RENK.lacivert }}>{metin}</div>
    );
  };
  const cikis = K(1, "how much") - 0.25;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* görselin sağındaki ton farkı kâğıt rengiyle yumuşatılır */}
        <div style={{ position: "absolute", left: 935, top: 0, width: 985, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 55px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "Every man")} capa={[480, 420]} konum={[320, 190]} metin="EVERY MAN FASTED" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "no group")} satirlar={s.meta.baslik?.satirlar ?? ["NO COMPARISON", "GROUP"]} x={1500} y={200}
        boyut={92} hiza="orta" />
      {kutu(K(0, "fasted"), 440, "FASTING GROUP", RENK.koyuYesil, false, cikis)}
      {kutu(K(1, "eating normally"), 590, "EATING NORMALLY: NONE", RENK.mercan, true, cikis)}
      <Ikon t={t} bas={K(0, "fasted") + 0.2} bitis={cikis} ad="onay" x={1795} y={495} boyut={72} />
      <Ikon t={t} bas={K(1, "eating normally") + 0.2} bitis={cikis} ad="carpi" x={1795} y={645} boyut={72} zemin={RENK.mercan} />
      {kutu(K(1, "fasting itself"), 440, "FASTING ITSELF", RENK.koyuYesil)}
      {kutu(K(1, "taking part"), 590, "TAKING PART IN A STUDY", RENK.altin)}
      <Ikon t={t} bas={K(1, "fasting itself") + 0.2} ad="soru" x={1795} y={495} boyut={72} zemin={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "taking part") + 0.2} ad="soru" x={1795} y={645} boyut={72} zemin={RENK.lacivert} />
    </>
  );
};

export default S32;
