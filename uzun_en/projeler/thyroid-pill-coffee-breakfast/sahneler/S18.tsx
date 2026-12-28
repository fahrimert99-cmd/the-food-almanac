// Sahne 18 — Georgetown denemesi: 65 yetişkin, üç program, her biri 8 hafta.
import React from "react";
import { ANTON, Baslik, Hap, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const TABAKLAR = [530, 970, 1427];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const t3 = K(1, "three"), t8 = K(1, "eight weeks");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 12, 1880])}>
        {TABAKLAR.map((x, i) => {
          const [sc, al] = pop(t, t3 + i * 0.3, 0.45);
          const [sh, ah] = pop(t, t8 + i * 0.12, 0.45);
          return (
            <React.Fragment key={x}>
              <div style={{ position: "absolute", left: x - 36, top: 610, width: 72, height: 72, borderRadius: "50%", background: RENK.lacivert,
                color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40,
                transform: `scale(${sc})`, opacity: al }}>{i + 1}</div>
              <div style={{ position: "absolute", left: x, top: 880, transform: `translateX(-50%) scale(${sh})`, opacity: ah }}>
                <Hap metin="8 WEEKS" renk={RENK.altin} boyut={28} />
              </div>
            </React.Fragment>
          );
        })}
      </Kamera>
      <Baslik t={t} bas={K(0, "Georgetown")} metin="GEORGETOWN" x={80} y={220} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "University")} metin="UNIVERSITY" x={80} y={330} boyut={104} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "Sixty")} vurgu="65" not="adults" x={220} y={405} genislik={260} boyut={96} />
      <Baslik t={t} bas={K(1, "hypothyroidism")} metin="hypothyroidism" x={380} y={445} boyut={32} renk={RENK.lacivert} font="inter" />
      <Baslik t={t} bas={K(1, "thyroid cancer")} metin="or thyroid cancer history" x={380} y={495} boyut={32} renk={RENK.lacivert} font="inter" />
      <Baslik t={t} bas={t3} metin="3 SCHEDULES" x={750} y={570} boyut={72} renk={RENK.altin} hiza="orta" />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S18;
