export default function Card({ cardTitle, cardContent }) {
  return (<div className="card">
    <div className="card-title">{cardTitle}</div>
    <div className="card-content">{cardContent}</div>
  </div>);
}
