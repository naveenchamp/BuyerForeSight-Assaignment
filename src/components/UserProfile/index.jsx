import { Link, useParams } from 'react-router-dom'
import Header from '../Header/index.jsx'
import {
  FiAlertTriangle,
  FiArrowLeft,
  FiBriefcase,
  FiExternalLink,
  FiGlobe,
  FiLoader,
  FiMail,
  FiMapPin,
  FiNavigation,
  FiPhone,
  FiRefreshCw,
  FiUser,
} from 'react-icons/fi'
import './index.css'

const apiStatusConstants = {
  PROCESS: 'PROCESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

const UserProfile = ({ buyersData, apiStatus, errorMessage, onReload }) => {
  const { id } = useParams()
  const selectedUser = buyersData.find((user) => String(user.id) === id)

  const renderProcessView = () => (
    <div className="user-profile-page">
      <Header statusLabel="User Detail" />
      <section className="profile-state-card">
        <FiLoader className="profile-loader-icon" aria-hidden="true" />
        <h1 className="profile-title">Loading user details</h1>
        <p className="profile-support-text">
          We are preparing the selected user profile.
        </p>
      </section>
    </div>
  )

  const renderFailureView = () => (
    <div className="user-profile-page">
      <Header statusLabel="User Detail" />
      <section className="profile-state-card">
        <FiAlertTriangle className="profile-state-icon" aria-hidden="true" />
        <h1 className="profile-title">Could not load this user</h1>
        <p className="profile-support-text">{errorMessage}</p>
        <div className="profile-actions">
          <button
            type="button"
            className="profile-primary-button"
            onClick={onReload}
          >
            <FiRefreshCw className="profile-inline-icon" aria-hidden="true" />
            Try again
          </button>
          <Link to="/Dashboard" className="profile-secondary-link profile-link-with-icon">
            <FiArrowLeft className="profile-inline-icon" aria-hidden="true" />
            Back to dashboard
          </Link>
        </div>
      </section>
    </div>
  )

  const renderNotFoundView = () => (
    <div className="user-profile-page">
      <Header statusLabel="User Detail" />
      <section className="profile-state-card">
        <FiAlertTriangle className="profile-state-icon" aria-hidden="true" />
        <h1 className="profile-title">User not found</h1>
        <p className="profile-support-text">
          This route does not match a user in the current dashboard list.
        </p>
        <Link to="/Dashboard" className="profile-secondary-link profile-link-with-icon">
          <FiArrowLeft className="profile-inline-icon" aria-hidden="true" />
          Back to dashboard
        </Link>
      </section>
    </div>
  )

  const renderSuccessView = () => (
    <div className="user-profile-page">
      <Header statusLabel="User Detail" />
      <main className="profile-main">
        <div className="profile-back-row">
          <Link to="/Dashboard" className="profile-secondary-link profile-link-with-icon">
            <FiArrowLeft className="profile-inline-icon" aria-hidden="true" />
            Back to dashboard
          </Link>
        </div>

        <section className="profile-hero-card">
          <div className="profile-identity-row">
            <div className="profile-avatar">
              {selectedUser.name
                .split(' ')
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0].toUpperCase())
                .join('')}
            </div>
            <div>
              <p className="profile-eyebrow">User profile</p>
              <h1 className="profile-title">{selectedUser.name}</h1>
              <p className="profile-support-text">@{selectedUser.username}</p>
            </div>
          </div>
          <div className="profile-actions">
            <a
              className="profile-primary-button"
              href={`mailto:${selectedUser.email}`}
            >
              <FiMail className="profile-inline-icon" aria-hidden="true" />
              Email user
            </a>
            <a
              className="profile-secondary-link profile-link-with-icon"
              href={`https://${selectedUser.website}`}
              target="_blank"
              rel="noreferrer"
            >
              <FiExternalLink className="profile-inline-icon" aria-hidden="true" />
              Open website
            </a>
          </div>
        </section>

        <section className="profile-grid">
          <article className="profile-card">
            <p className="profile-card-label profile-label-row">
              <FiUser className="profile-inline-icon" aria-hidden="true" />
              Contact
            </p>
            <div className="profile-info-list">
              <div>
                <p className="profile-field-label profile-label-row">
                  <FiMail className="profile-inline-icon" aria-hidden="true" />
                  Email
                </p>
                <p className="profile-field-value">{selectedUser.email}</p>
              </div>
              <div>
                <p className="profile-field-label profile-label-row">
                  <FiPhone className="profile-inline-icon" aria-hidden="true" />
                  Phone
                </p>
                <p className="profile-field-value">{selectedUser.phone}</p>
              </div>
              <div>
                <p className="profile-field-label profile-label-row">
                  <FiGlobe className="profile-inline-icon" aria-hidden="true" />
                  Website
                </p>
                <p className="profile-field-value">{selectedUser.website}</p>
              </div>
            </div>
          </article>

          <article className="profile-card">
            <p className="profile-card-label profile-label-row">
              <FiBriefcase className="profile-inline-icon" aria-hidden="true" />
              Company
            </p>
            <div className="profile-info-list">
              <div>
                <p className="profile-field-label">Name</p>
                <p className="profile-field-value">{selectedUser.company?.name}</p>
              </div>
              <div>
                <p className="profile-field-label">Catch phrase</p>
                <p className="profile-field-value">
                  {selectedUser.company?.catchPhrase}
                </p>
              </div>
              <div>
                <p className="profile-field-label">Business</p>
                <p className="profile-field-value">{selectedUser.company?.bs}</p>
              </div>
            </div>
          </article>

          <article className="profile-card profile-card-wide">
            <p className="profile-card-label profile-label-row">
              <FiMapPin className="profile-inline-icon" aria-hidden="true" />
              Address
            </p>
            <div className="profile-info-grid">
              <div>
                <p className="profile-field-label">Street</p>
                <p className="profile-field-value">{selectedUser.address?.street}</p>
              </div>
              <div>
                <p className="profile-field-label">Suite</p>
                <p className="profile-field-value">{selectedUser.address?.suite}</p>
              </div>
              <div>
                <p className="profile-field-label">City</p>
                <p className="profile-field-value">{selectedUser.address?.city}</p>
              </div>
              <div>
                <p className="profile-field-label">Zipcode</p>
                <p className="profile-field-value">{selectedUser.address?.zipcode}</p>
              </div>
              <div>
                <p className="profile-field-label profile-label-row">
                  <FiNavigation className="profile-inline-icon" aria-hidden="true" />
                  Geo
                </p>
                <p className="profile-field-value">
                  {selectedUser.address?.geo?.lat}, {selectedUser.address?.geo?.lng}
                </p>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  )

  switch (apiStatus) {
    case apiStatusConstants.PROCESS:
      return renderProcessView()
    case apiStatusConstants.FAILURE:
      return renderFailureView()
    case apiStatusConstants.SUCCESS:
      return selectedUser ? renderSuccessView() : renderNotFoundView()
    default:
      return renderProcessView()
  }
}

export default UserProfile
