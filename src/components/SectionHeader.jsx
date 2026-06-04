export default function SectionHeader({ title, sub }) {
  return (
    <div className="text-center mb-14">
      <h2 className="section-title mb-3">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  )
}
