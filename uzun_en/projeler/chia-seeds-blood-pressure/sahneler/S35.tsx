// Sahne 35 — kredi yalnız chia'nın değil; araştırmacının bildirilen bağları.
import React from "react";
import { ANTON, BaslikBlok, INTER, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t1 = K(0, "cannot"), tBit = K(1, "lead researcher") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 36, 1780])}>
        <Etiket t={t} bas={K(1, "lead researcher")} capa={[1290, 340]} konum={[1180, 105]} renk={RENK.lacivert} metin="LEAD RESEARCHER" />
        <Etiket t={t} bas={K(1, "this kind of chia")} capa={[560, 560]} konum={[230, 560]} metin="THIS CHIA" renk={RENK.yesil} />
      </Kamera>
      {t < tBit + 0.5 && (
        <div style={{ opacity: sol(t, tBit) }}>
          {/* üçlü karışım: sıra değil, birlikte (+) */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 888, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
            {["CHIA", "FIBER", "GINSENG"].map((m, i) => {
              const [sc, al] = pop(t, t1 + i * 0.4, 0.5);
              return (
                <React.Fragment key={m}>
                  {i > 0 && <span style={{ opacity: al, fontFamily: ANTON, fontSize: 44, color: RENK.altin }}>+</span>}
                  <div style={{ opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik, border: `3px solid ${i ? RENK.altin : RENK.yesil}`,
                    borderRadius: 999, padding: "8px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.murekkep }}>{m}</div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
      <BaslikBlok t={t} bas={K(1, "worth knowing")} satirlar={["WORTH", "KNOWING"]} x={1700} y={220} boyut={82} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "reported ties")} vurgu="TIES" not="reported, to companies selling this kind of chia" x={1715} y={400}
        boyut={80} genislik={330} renk={RENK.mercan} />
    </>
  );
};

export default S35;
