export default function PageTitle({ title, description, action }) {
  return <div className="page-heading">
    <div><h1>{title}</h1>{description && <p>{description}</p>}</div>
    {action && <div>{action}</div>}
  </div>;
}
