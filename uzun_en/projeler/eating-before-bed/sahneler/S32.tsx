// Sahne 32 — boş günlük: sayfalara not düşülür (bağlantı, hafıza, tıbbi öneri, kendi akşamların).
import React from "react";
import { INTER, ANTON, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSen = K(2, "Your own");
  // sayfa yazısı: x = sayfa ortası (görsel koordinatı)
  const yazi = (bas: number, x: number, y: number, metin: string, boyut: number, renk: string, anton = true, bitis = 1e9) => {
    const p = eout(ilerle(t, bas, 0.6));
    return (
      <div style={{ position: "absolute", left: x - 260, width: 520, top: y + (1 - p) * 18, opacity: p * sol(t, bitis), textAlign: "center",
        fontFamily: anton ? ANTON : INTER, fontWeight: anton ? 400 : 700, fontSize: boyut, lineHeight: 1.18, color: renk }}>{metin}</div>
    );
  };
  return (
    <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
      {yazi(K(0, "link"), 645, 390, "A LINK", 120, RENK.lacivert)}
      {yazi(K(0, "not proof"), 660, 540, "NOT PROOF OF CAUSE", 50, RENK.mercan)}
      {yazi(K(0, "memory"), 670, 680, "Relied on memory of habits", 34, RENK.murekkep, false)}
      {yazi(K(1, "points"), 1180, 360, "SAME DIRECTION", 72, RENK.koyuYesil, true, tSen)}
      {yazi(K(1, "medical advice"), 1190, 500, "as medical advice", 42, RENK.murekkep, false, tSen)}
      {yazi(tSen + 0.3, 1185, 370, "YOUR OWN EVENINGS", 62, RENK.koyuYesil)}
      {yazi(K(2, "worth watching"), 1200, 500, "are worth watching", 42, RENK.murekkep, false)}
      {yazi(K(2, "your nights"), 1220, 610, "Your nights count", 42, RENK.altin, false)}
    </Kamera>
  );
};

export default S32;
