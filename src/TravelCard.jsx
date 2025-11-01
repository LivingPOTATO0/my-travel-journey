export default function TravelCard({ country, title, date, desc, img, map }) {
    return (
        <article className="card">
            <img className="card-img" src={img} alt={title} />

            <div className="card-body">
                <div className="card-meta">
                    <span className="pin">📍</span>
                    <span className="country">{country}</span>
                    <a className="view-map" href="#" onClick={(e) => e.preventDefault()}>{map}</a>
                </div>

                <h2 className="card-title">{title}</h2>
                <div className="card-date">{date}</div>
                <p className="card-desc">{desc}</p>
            </div>
        </article>
    );
}
