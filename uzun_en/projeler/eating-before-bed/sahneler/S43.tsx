// Sahne 43 — uyurken fark edilmeyen düşüş: sensör, alarm, doktora söyle
import React from "react";
import { Baslik, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAlarm = K(0, "sound an alarm"), tSor = K(0, "ask your doctor"), t2 = s.cumleler[1].bas;
  const tAnlat = K(1, "mention them");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* sensördeki sahte yazı */}
        <div style={{ position: "absolute", left: 482, top: 750, width: 90, height: 17, borderRadius: "50%",
          background: "#e2e0d8", transform: "rotate(9deg)" }} />
        <Etiket t={t} bas={K(0, "continuous glucose monitor")} bitis={t2} capa={[527, 735]} konum={[330, 890]} metin="GLUCOSE MONITOR" renk={RENK.yesil} />
        <Etiket t={t} bas={tAlarm} bitis={t2} capa={[1015, 705]} konum={[1020, 440]} metin="ALARM" renk={RENK.mercan} />
        {t >= tAlarm && t < t2 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, t2) }}>
            {[0, 1, 2].map((i) => {
              const u = ((t - tAlarm) * 0.8 + i / 3) % 1;
              return <ellipse key={i} cx={1015} cy={705} rx={60 + 330 * u} ry={25 + 130 * u} fill="none" stroke={RENK.mercan}
                strokeWidth={5} opacity={(1 - u) * 0.55} />;
            })}
          </svg>
        )}
      </Kamera>
      <Baslik t={t} bas={K(0, "sleep right through")} bitis={tSor - 0.3} metin="SLEEPING THROUGH" x={1420} y={220} boyut={78} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "a low")} bitis={tSor - 0.3} metin="A LOW?" x={1420} y={320} boyut={96} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={tSor} bitis={t2} metin="ASK YOUR DOCTOR" x={1420} y={220} boyut={78} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "whether one")} bitis={t2} metin="Does a monitor make sense for you?" x={1420} y={280} hiza="orta" genislik={720} />
      <Panel a={eout(ilerle(t, t2, 0.6))} genislik={780} />
      <Baslik t={t} bas={tAnlat} metin="MENTION IT" x={1860} y={280} boyut={112} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={K(1, "next visit")} metin="AT YOUR NEXT VISIT" x={1860} y={400} boyut={58} renk={RENK.lacivert} hiza="sag" />
      <Not t={t} bas={tAnlat + 0.1} metin="past night lows" x={1860} y={460} hiza="sag" boyut={36} />
      <Not t={t} bas={K(1, "even if")} metin="even if they passed quickly" x={1860} y={530} hiza="sag" boyut={36} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S43;
