import { wedding } from "@/lib/wedding";

export default function Footer() {
  const year = wedding.dateISO.slice(0, 4);
  return (
    <footer className="wedding-footer">
      <div className="footer-shimmer-edge" aria-hidden="true"></div>
      <div className="footer-monogram gold-foil-light">
        {wedding.bride.firstName} &amp; {wedding.groom.firstName}
      </div>
      <div className="footer-hashtag">{wedding.monogram} &bull; Wedding Celebrations {year}</div>
    </footer>
  );
}
