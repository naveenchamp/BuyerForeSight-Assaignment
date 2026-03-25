import { Link } from 'react-router-dom'
import {
  FiBarChart2,
  FiChevronRight,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi'
import './index.css'

const getInitials = (fullName) =>
  fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

const UserDetails = ({ user }) => {
  const { id, name, company, address, email, phone } = user
  const locationLabel = address?.city ?? 'Singapore'

  return (
    <article className="buyer-card">
      <div className="buyer-card-header">
        <div className="buyer-avatar">{getInitials(name)}</div>
        <div>
          <h4 className="buyer-name">{name}</h4>
          <p className="buyer-company">{company?.name}</p>
        </div>
        <FiChevronRight className="buyer-open-icon" aria-hidden="true" />
      </div>

      <div className="buyer-metric-grid">
        <div>
          <p className="meta-label meta-label-row">
            <FiMapPin className="meta-icon" aria-hidden="true" />
            Location
          </p>
          <p className="meta-value">{locationLabel}</p>
        </div>
        <div>
          <p className="meta-label meta-label-row">
            <FiMail className="meta-icon" aria-hidden="true" />
            Email
          </p>
          <p className="meta-value">{email}</p>
        </div>
        <div>
          <p className="meta-label meta-label-row">
            <FiPhone className="meta-icon" aria-hidden="true" />
            Phone
          </p>
          <p className="meta-value">{phone}</p>
        </div>
      </div>

      <div className="buyer-actions">
        <Link className="buyer-action buyer-action-primary" to={`/user/${id}`}>
          <FiChevronRight className="buyer-action-icon" aria-hidden="true" />
          View Details
        </Link>
        <a className="buyer-action" href={`mailto:${user.email}`}>
          <FiMail className="buyer-action-icon" aria-hidden="true" />
          Contact Buyer
        </a>
        <Link className="buyer-action" to={`/user/${id}?view=analysis`}>
          <FiBarChart2 className="buyer-action-icon" aria-hidden="true" />
          Analyze
        </Link>
      </div>
    </article>
  )
}

export default UserDetails
