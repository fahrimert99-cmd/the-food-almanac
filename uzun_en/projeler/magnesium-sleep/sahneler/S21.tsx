// Sahne 21 — ABD denemesi: masadaki iki kâse iki kol; sağda 100 kişilik nokta ızgarası.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, VurguRozet } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYuz = K(1, "One hundred");
  const aK = eout(ilerle(t, 0.1, 0.5));
  const [sh, ah] = pop(t, K(1, "seven weeks"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(1, "magnesium citrate")} capa={[420, 640]} konum={[230, 380]} renk={RENK.altin} metin="MAGNESIUM CITRATE" />
        <Etiket t={t} bas={K(1, "placebo")} capa={[735, 640]} konum={[930, 380]} renk={RENK.altin} metin="PLACEBO" />
      </Kamera>
      {/* kaynak sağda: sol üstte pencere var */}
      <div style={{ position: "absolute", right: 60, top: 116, opacity: aK, display: "flex", alignItems: "center", gap: 14, background: RENK.lacivert,
        borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />{s.meta.etiket}
      </div>
      <BaslikBlok t={t} bas={K(0, "United States")} satirlar={["UNITED STATES"]} x={1520} y={240} boyut={96} hiza="orta" bitis={tYuz - 0.2} />
      <Not t={t} bas={K(0, "larger")} metin="A larger study" x={1520} y={320} boyut={38} hiza="orta" bitis={tYuz - 0.2} />
      <BaslikBlok t={t} bas={tYuz} satirlar={s.meta.baslik!.satirlar} x={1520} y={240} boyut={108} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 100 }, (_, i) => (
          <circle key={i} cx={1340 + (i % 20) * 19} cy={335 + Math.floor(i / 20) * 24} r={7} fill={RENK.koyuYesil}
            opacity={eout(ilerle(t, tYuz + 0.1 + i * 0.01, 0.3))} />
        ))}
      </svg>
      <Not t={t} bas={K(1, "51")} metin="Aged 51 to 85 with poor sleep" x={1520} y={470} boyut={32} hiza="orta" genislik={640} />
      <VurguRozet t={t} bas={K(1, "320")} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1520} y={545} genislik={460} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1520, top: 800, transform: `translate(-50%,0) scale(${sh})`, opacity: ah, background: RENK.altin,
        color: "#fff", borderRadius: 999, padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 3, whiteSpace: "nowrap" }}>7 WEEKS</div>
    </>
  );
};

export default S21;
