// Sahne 33 — eski havuz: hafif düşük risk; ilişki koruma demek değil; ters nedensellik.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, BaslikBlok, Hap, Ikon, Kamera, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, pop,
  sol } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(1, "These are"), uc = K(2, "People");
  const adimlar = [
    { bas: K(2, "coffee bothers"), metin: "COFFEE BOTHERS THEM", renk: RENK.mercan },
    { bas: K(2, "drink less"), metin: "THEY DRINK LESS", renk: RENK.altin },
    { bas: K(2, "look healthier"), metin: "REGULARS LOOK HEALTHIER", renk: RENK.koyuYesil },
  ];
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: RENK.kagit }} />
      {/* çerçeveli gravür sola alınır, sağ taraf yazıya kalır */}
      <div style={{ position: "absolute", left: -270, top: 0, width: 1920, height: 1080 }}>
        <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [55, 30, 1810])} />
      </div>
      <div style={{ position: "absolute", left: 1450, top: 0, width: 220, height: 1080,
        background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 80%, ${kagit(1)})` }} />

      <BaslikBlok t={t} bas={K(0, "slightly lower")} satirlar={["SLIGHTLY", "LOWER RISK"]} x={1600} y={380} boyut={96} hiza="orta"
        bitis={iki - 0.2} />
      <Not t={t} bas={K(0, "coffee drinkers")} metin="among coffee drinkers" x={1600} y={560} hiza="orta" genislik={560} boyut={36}
        bitis={iki - 0.2} />

      <BaslikBlok t={t} bas={K(1, "associations")} satirlar={["ASSOCIATIONS", "ONLY"]} x={1600} y={380} boyut={88} hiza="orta"
        bitis={uc - 0.2} />
      <Ikon t={t} bas={K(1, "protects")} ad="carpi" x={1600} y={600} zemin={RENK.mercan} bitis={uc - 0.2} />
      <Not t={t} bas={K(1, "protects") + 0.1} metin="not proof of protection" x={1600} y={665} hiza="orta" genislik={560} boyut={36}
        bitis={uc - 0.2} />

      <Baslik t={t} bas={uc} metin="ANOTHER REASON?" x={1600} y={250} boyut={70} hiza="orta" renk={RENK.lacivert} />
      {adimlar.map((a, i) => {
        const [sc, al] = pop(t, a.bas, 0.5);
        const y = 370 + i * 170;
        return (
          <React.Fragment key={a.metin}>
            {i > 0 && (
              <div style={{ position: "absolute", left: 1600, top: y - 92, transform: "translateX(-50%)", opacity: al * sol(t, 1e9),
                fontFamily: ANTON, fontSize: 60, color: RENK.altin }}>↓</div>
            )}
            <div style={{ position: "absolute", left: 1600, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
              <Hap metin={a.metin} renk={a.renk} boyut={28} />
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S33;
