// Sahne 20 — etki küçük–orta; ortalama, tedavi değil.
import React from "react";
import { ANTON, AbsoluteFill, BaslikBlok, INTER, Kamera, Liste, Not, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ort = K(2, "average");
  const a = eout(ilerle(t, K(1, "yardstick"), 0.5));
  const [sm, am] = pop(t, K(1, "small"), 0.5);
  const uc = eout(ilerle(t, K(1, "moderate"), 0.5));
  const X = [1030, 1310, 1590, 1870];
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1800])}>
        {/* cetveldeki bozuk rakamları kapat */}
        {([[682, 494, 30, "#e8c597"], [714, 506, 16, "#e8c597"], [785, 414, 36, "#ecd3a8"], [906, 347, 42, "#eee6d2"], [995, 286, 40, "#f1e4c8"]] as const).map(([x, y, r, c]) => (
          <div key={x} style={{ position: "absolute", left: x - r, top: y - r * 0.75, width: r * 2, height: r * 1.5, borderRadius: "50%",
            background: c, boxShadow: `0 0 6px 3px ${c}` }} />
        ))}
      </Kamera>
      <AbsoluteFill style={{ background: `linear-gradient(to right, ${kagit(0)} 40%, ${kagit(0.95)} 60%)` }} />
      <div style={{ position: "absolute", left: 1500, top: 250, transform: "translateX(-50%)", opacity: eout(ilerle(t, 0, 0.4)) * sol(t, K(1, "small") - 0.2),
        fontFamily: ANTON, fontSize: 104, color: RENK.lacivert, whiteSpace: "nowrap" }}>HOW MUCH LESS?</div>
      <BaslikBlok t={t} bas={K(1, "small")} satirlar={s.meta.baslik!.satirlar} x={1500} y={230} boyut={140} hiza="orta" />
      {/* niteliksel ölçek */}
      <div style={{ opacity: a * sol(t, ort - 0.2) }}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <line x1={X[0]} x2={X[3]} y1={640} y2={640} stroke={RENK.murekkep} strokeWidth={6} strokeLinecap="round" />
          {X.map((x) => <line key={x} x1={x} x2={x} y1={618} y2={662} stroke={RENK.murekkep} strokeWidth={5} />)}
          <rect x={X[0] + 140} y={624} width={(X[2] - X[0] - 140) * uc} height={32} rx={16} fill={RENK.altin} opacity={am} />
          <circle cx={X[0] + 140 + 190 * uc} cy={640} r={24 * sm} fill={RENK.koyuYesil} stroke="#fff" strokeWidth={5} />
        </svg>
        {["SMALL", "MODERATE", "LARGE"].map((m, i) => (
          <div key={m} style={{ position: "absolute", left: (X[i] + X[i + 1]) / 2, top: 690, transform: "translateX(-50%)",
            fontFamily: INTER, fontWeight: 800, fontSize: 30, color: i === 2 ? RENK.gri : RENK.lacivert }}>{m}</div>
        ))}
      </div>
      <Not t={t} bas={ort} metin={s.meta.baslik!.not!} x={1500} y={475} hiza="orta" genislik={700} boyut={42} agirlik={800} />
      <Liste t={t} x={1120} y={570} isaret="carpi" boyut={38} genislik={760} aralik={100} ogeler={[
        { bas: K(2, "not a cure"), metin: "Not a cure", renk: RENK.mercan },
        { bas: K(2, "nothing at all"), metin: "Some may notice nothing", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S20;
