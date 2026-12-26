// Sahne 13 — 40 katılımcı: 23 kadın, 17 erkek, yaş 29–69.
import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKadin = K(1, "23"), tErkek = K(1, "17"), tYas = K(1, "aged"), tOrt = K(1, "average");
  const pY = eout(ilerle(t, tYas, 0.5)), pA = eout(ilerle(t, K(1, "29"), 0.9));
  const [so, ao] = pop(t, tOrt, 0.5);
  const x0 = 1140, x1 = 1740, yx = (v: number) => x0 + ((v - 29) / 40) * (x1 - x0);
  const yazi = { fontFamily: INTER, fontWeight: 800, color: RENK.lacivert } as const;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        {/* duvardaki bozuk resim: boş çerçeve */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="670,256 788,250 788,426 670,427" fill="#F3EEE2" />
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "Forty")} metin={s.meta.baslik!.satirlar[0]} x={1440} y={170} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "mildly")} bitis={tKadin - 0.1} metin="MILDLY HIGH CHOLESTEROL" x={1440} y={275} boyut={32}
        hiza="orta" font="inter" agirlik={800} renk={RENK.koyuYesil} />
      {/* 40 nokta = 40 kişi */}
      {Array.from({ length: 40 }, (_, i) => {
        const [sc, al] = pop(t, K(0, "adults") + i * 0.035, 0.4);
        const renk = i < 23 && t >= tKadin + i * 0.02 ? RENK.mercan : i >= 23 && t >= tErkek + (i - 23) * 0.02 ? RENK.koyuYesil : "#B9B2A3";
        return (
          <div key={i} style={{ position: "absolute", left: 1185 + (i % 10) * 54, top: 340 + Math.floor(i / 10) * 58, width: 36, height: 36,
            borderRadius: "50%", background: renk, opacity: al, transform: `scale(${sc})` }} />
        );
      })}
      <Baslik t={t} bas={tKadin} metin="23 WOMEN" x={1290} y={610} boyut={56} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={tErkek} metin="17 MEN" x={1610} y={610} boyut={56} hiza="orta" renk={RENK.koyuYesil} />
      {/* yaş aralığı */}
      <div style={{ position: "absolute", left: x0, top: 760, width: (x1 - x0) * pA, height: 14, borderRadius: 7, background: RENK.altin, opacity: pY }} />
      <div style={{ ...yazi, position: "absolute", left: x0, top: 788, transform: "translateX(-50%)", fontSize: 36, opacity: pY }}>29</div>
      <div style={{ ...yazi, position: "absolute", left: x1, top: 788, transform: "translateX(-50%)", fontSize: 36, opacity: eout(ilerle(t, K(1, "69"), 0.4)) }}>69</div>
      <div style={{ ...yazi, position: "absolute", left: 1440, top: 700, transform: "translateX(-50%)", fontSize: 26, letterSpacing: 4, opacity: pY }}>AGE</div>
      <div style={{ position: "absolute", left: yx(51) - 17, top: 750, width: 34, height: 34, borderRadius: "50%", background: RENK.lacivert,
        border: "4px solid #FCF8EC", boxSizing: "border-box", opacity: ao, transform: `scale(${so})` }} />
      <div style={{ ...yazi, position: "absolute", left: yx(51), top: 788, transform: `translateX(-50%) scale(${so})`, fontSize: 30, opacity: ao, whiteSpace: "nowrap" }}>AVERAGE 51</div>
      <Baslik t={t} bas={K(2, "not only")} metin="NOT ONLY OLDER PEOPLE" x={1440} y={890} boyut={54} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S13;
