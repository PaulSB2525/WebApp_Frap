export default function DashboardCard({ color, title, value }) {
    return (
      <div className="col-xl-3 col-md-6 mb-4">
        <div className={`card bg-${color} text-white h-100`}>
          <div className="card-body">
            <div className="fw-bold">{title}</div>
            <div className="fs-4">{value}</div>
          </div>
        </div>
      </div>
    );
}