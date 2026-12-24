// Sahne 11 — boş defter sayfalarına çalışma yöntemi yazılır (görsel koordinatında).
import React from "react";
import { ANTON, INTER, IkonYol, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tRapor = K(0, "participants reported"), tKars = K(1, "compared heart disease");
  const tSik = K(1, "often ate nuts"), tNadir = K(1, "rarely or never");
  const tFis = K(2, "Peanuts"), tPb = K(2, "peanut butter"), tAyri = K(2, "separately");
  const b1 = sol(t, c[1].bas - 0.1), b2 = sol(t, c[2].bas - 0.1);
  const yazi = (bas: number, x: number, y: number, w: number, boyut: number, renk: string, metin: string, anton = true) => {
    const p = eout(ilerle(t, bas, 0.45));
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", opacity: p,
        transform: `translateY(${(1 - p) * 14}px)`, fontFamily: anton ? ANTON : INTER, fontWeight: anton ? 400 : 800,
        fontSize: boyut, lineHeight: 1.2, color: renk }}>{metin}</div>
    );
  };
  const kart = (bas: number, x: number, y: number, renk: string, metin: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: 440, height: 130, boxSizing: "border-box", display: "flex",
        alignItems: "center", justifyContent: "center", transform: `scale(${sc})`, opacity: al, border: `5px solid ${renk}`,
        borderRadius: 24, background: "#FCF8EC", fontFamily: ANTON, fontSize: 52, color: renk, whiteSpace: "nowrap" }}>{metin}</div>
    );
  };
  return (
    <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
      {/* 1. cümle: ne yediklerini bildirdiler */}
      <div style={{ opacity: b1 }}>
        {yazi(K(0, "From time"), 340, 320, 560, 36, RENK.altin, "FROM TIME TO TIME", false)}
        {yazi(tRapor, 340, 390, 560, 80, RENK.lacivert, "DIET REPORTS")}
        {[0, 1, 2].map((i) => {
          const bas = K(0, "what they ate") + i * 0.2 - 0.3;
          const p = eout(ilerle(t, bas, 0.4));
          return (
            <div key={i} style={{ position: "absolute", left: 420, top: 540 + i * 90, display: "flex", alignItems: "center", gap: 24, opacity: p }}>
              <IkonYol ad="onay" boyut={54} renk={RENK.yesil} />
              <div style={{ width: 320 * p, height: 10, borderRadius: 5, background: RENK.gri, opacity: 0.45 }} />
            </div>
          );
        })}
      </div>
      {/* 2. cümle: karşılaştırma */}
      <div style={{ opacity: b2 }}>
        {yazi(tSik, 340, 420, 560, 70, RENK.koyuYesil, "OFTEN")}
        {yazi(tSik + 0.15, 340, 520, 560, 38, RENK.lacivert, "ate nuts", false)}
        {yazi(tKars, 340, 320, 560, 36, RENK.altin, "HEART DISEASE", false)}
        {yazi(tNadir, 950, 340, 400, 64, RENK.mercan, "RARELY")}
        {yazi(tNadir + 0.15, 950, 425, 400, 64, RENK.mercan, "OR NEVER")}
        {yazi(K(1, "never did"), 950, 520, 340, 38, RENK.lacivert, "ate nuts", false)}
      </div>
      {/* 3. cümle: ayrı ayrı sayıldı */}
      {yazi(c[2].bas, 340, 330, 560, 36, RENK.altin, "COUNTED", false)}
      {kart(tFis, 400, 420, RENK.koyuYesil, "PEANUTS")}
      {kart(tPb, 400, 620, RENK.altin, "PEANUT BUTTER")}
      {yazi(tAyri, 950, 350, 420, 70, RENK.lacivert, "SEPARATELY")}
    </Kamera>
  );
};

export default S11;
