import TravelCard from "./TravelCard";
import "./index.css";

export default function App() {
  const items = [
    {
      country: "JAPAN",
      title: "Mount Fuji",
      date: "12 Jan, 2021 - 24 Jan, 2021",
      desc: `Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan.`,
      img: "https://scrimba.com/links/travel-journal-japan-image-url",
      map: "View on Google Maps"
    },
    {
      country: "AUSTRALIA",
      title: "Sydney Opera House",
      date: "27 May, 2021 - 8 Jun, 2021",
      desc: `The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour.`,
      img: "https://scrimba.com/links/travel-journal-australia-image-url",
      map: "View on Google Maps"
    },
    {
      country: "NORWAY",
      title: "Geirangerfjord",
      date: "01 Oct, 2021 - 18 Nov, 2021",
      desc: `The Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway.`,
      img: "https://scrimba.com/links/travel-journal-norway-image-url",
      map: "View on Google Maps"
    }
  ];

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="logo">my travel journal.</div>
        </div>
      </header>

      <main className="container">
        {items.map((it, idx) => (
          <TravelCard key={idx} {...it} />
        ))}
      </main>
    </div>
  );
}
