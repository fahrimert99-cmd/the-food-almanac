// Sahne 39 — şematik: üç biçimde benzer tepe; meyve suyu sonrası sert düşüş ve daha yüksek insülin.
import React from "react";
import { ANTON, INTER, KanSekeriGrafigi, Kamera, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const ELMA: [number, number][] = [[0, 100], [15, 140], [30, 182], [45, 170], [60, 150], [90, 128], [120, 112]];
const PURE: [number, number][] = [[0, 100], [15, 148], [30, 185], [45, 164], [60, 140], [90, 118], [120, 108]];
const SUYU: [number, number][] = [[0, 100], [15, 156], [30, 184], [45, 142], [60, 112], [90, 101], [120, 103]];

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tG = K(0, "blood glucose") - 0.3;
  const a = eout(ilerle(t, tG, 0.6));
  const tSuyu = K(1, "after juice"), tDus = K(1, "dropped"), tIns = K(1, "insulin");
  const pD = eout(ilerle(t, tDus, 0.6));
  const aI = eout(ilerle(t, tIns, 0.5));
  const COLS = [{ ad: "WHOLE", renk: RENK.yesil, h: 190, bas: tIns }, { ad: "JUICE", renk: RENK.mercan, h: 300, bas: K(1, "higher") }];
  const efsane = [["WHOLE APPLES", RENK.yesil], ["PURÉE", RENK.altin], ["JUICE", RENK.mercan]];
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 25, 1820])} />
      <Ortu a={0.95 * a} />
      <div style={{ position: "absolute", inset: 0, opacity: a }}>
        <div style={{ position: "absolute", left: 180, top: 130, display: "flex", alignItems: "center", gap: 28 }}>
          <span style={{ fontFamily: ANTON, fontSize: 66, color: RENK.koyuYesil }}>BLOOD GLUCOSE</span>
          <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: RENK.altin, border: `3px solid ${RENK.altin}`,
            borderRadius: 999, padding: "6px 18px" }}>ILLUSTRATIVE</span>
        </div>
        <div style={{ position: "absolute", left: 260, top: 240, display: "flex", gap: 34 }}>
          {efsane.map(([ad, renk]) => (
            <div key={ad} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>
              <span style={{ width: 36, height: 12, borderRadius: 6, background: renk }} />{ad}
            </div>
          ))}
        </div>
        <KanSekeriGrafigi t={t} x0={260} x1={1180} yt={340} yb={860} ymax={220} cizimBas={tG + 0.2} cizimSure={2.6} dkBirim="min"
          egriler={[{ noktalar: ELMA, renk: RENK.yesil }, { noktalar: PURE, renk: RENK.altin }, { noktalar: SUYU, renk: RENK.mercan, kalinlik: 11 + (t > tSuyu ? 4 : 0) }]} />
        {/* düşüş oku */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: pD }}>
          <path d="M 640 430 L 672 620" stroke={RENK.mercan} strokeWidth={8} strokeLinecap="round" fill="none" />
          <polygon points="654,618 690,611 678,648" fill={RENK.mercan} />
        </svg>
        <div style={{ position: "absolute", left: 700, top: 420, opacity: pD, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.mercan }}>SHARP DROP</div>
      </div>
      <div style={{ position: "absolute", left: 1360, top: 330, width: 440, height: 530, opacity: aI, background: "#FCF8EC",
        border: `3px solid ${RENK.lacivert}`, borderRadius: 26 }}>
        <div style={{ textAlign: "center", paddingTop: 20, fontFamily: ANTON, fontSize: 58, color: RENK.lacivert }}>INSULIN</div>
        {COLS.map((c, i) => {
          const [, al] = pop(t, c.bas, 0.5);
          return (
            <React.Fragment key={c.ad}>
              <div style={{ position: "absolute", left: 70 + i * 180, bottom: 74, width: 120, height: c.h * eout(ilerle(t, c.bas, 0.9)),
                background: c.renk, borderRadius: 10 }} />
              <div style={{ position: "absolute", left: 70 + i * 180, width: 120, bottom: 24, textAlign: "center", opacity: al,
                fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.murekkep }}>{c.ad}</div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S39;
