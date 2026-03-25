import { useState } from 'react'
import { Link } from 'react-router-dom'
import FiltertheUsers from '../FiltertheUsers'
import Header from '../Header'
import UserDetails from '../UserDetails'
import {
  FiAlertTriangle,
  FiBarChart2,
  FiBriefcase,
  FiFilter,
  FiGrid,
  FiList,
  FiMail,
  FiMapPin,
  FiRefreshCw,
  FiRepeat,
  FiRotateCcw,
  FiSearch,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import './index.css'

const apiStatusConstants = {
  PROCESS: 'PROCESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

const filterConstants = {
  ALL: 'ALL',
  DEFAULT: 'DEFAULT',
  A_TO_Z: 'A_TO_Z',
  Z_TO_A: 'Z_TO_A',
}

const directoryViewConstants = {
  CARDS: 'CARDS',
  TABLE: 'TABLE',
}

const Home = ({ buyersData, apiStatus, errorMessage, onReload }) => {
  const [searchInput, setSearchInput] = useState('')
  const [selectedCity, setSelectedCity] = useState(filterConstants.ALL)
  const [selectedCompany, setSelectedCompany] = useState(filterConstants.ALL)
  const [sortOrder, setSortOrder] = useState(filterConstants.DEFAULT)
  const [directoryView, setDirectoryView] = useState(
    directoryViewConstants.TABLE,
  )

  const normalizedSearchInput = searchInput.trim().toLowerCase()
  const totalBuyerCount = buyersData.length
  const uniqueCompanyCount = new Set(
    buyersData.map(({ company }) => company?.name).filter(Boolean),
  ).size
  const uniqueCityCount = new Set(
    buyersData.map(({ address }) => address?.city).filter(Boolean),
  ).size
  const companyOptions = Array.from(
    new Set(buyersData.map(({ company }) => company?.name).filter(Boolean)),
  ).sort((firstValue, secondValue) => firstValue.localeCompare(secondValue))
  const cityOptions = Array.from(
    new Set(buyersData.map(({ address }) => address?.city).filter(Boolean)),
  ).sort((firstValue, secondValue) => firstValue.localeCompare(secondValue))
  const filteredBuyersData = buyersData.filter(
    ({ name, email, company, address }) => {
      const matchesSearch =
        normalizedSearchInput === '' ||
        [name, email, company?.name ?? '', address?.city ?? ''].some(
          (fieldValue) =>
            fieldValue.toLowerCase().includes(normalizedSearchInput),
        )
      const matchesCity =
        selectedCity === filterConstants.ALL || address?.city === selectedCity
      const matchesCompany =
        selectedCompany === filterConstants.ALL ||
        company?.name === selectedCompany

      return matchesSearch && matchesCity && matchesCompany
    },
  )
  const sortedFilteredBuyersData = [...filteredBuyersData]

  switch (sortOrder) {
    case filterConstants.A_TO_Z:
      sortedFilteredBuyersData.sort((firstBuyer, secondBuyer) =>
        firstBuyer.name.localeCompare(secondBuyer.name),
      )
      break
    case filterConstants.Z_TO_A:
      sortedFilteredBuyersData.sort((firstBuyer, secondBuyer) =>
        secondBuyer.name.localeCompare(firstBuyer.name),
      )
      break
    default:
      break
  }

  const hasActiveFilters =
    normalizedSearchInput !== '' ||
    selectedCity !== filterConstants.ALL ||
    selectedCompany !== filterConstants.ALL ||
    sortOrder !== filterConstants.DEFAULT

  const onChangeSearchInput = (event) => {
    setSearchInput(event.target.value)
  }

  const onChangeSelectedCity = (event) => {
    setSelectedCity(event.target.value)
  }

  const onChangeSelectedCompany = (event) => {
    setSelectedCompany(event.target.value)
  }

  const onChangeSortOrder = (event) => {
    setSortOrder(event.target.value)
  }

  const resetFilters = () => {
    setSearchInput('')
    setSelectedCity(filterConstants.ALL)
    setSelectedCompany(filterConstants.ALL)
    setSortOrder(filterConstants.DEFAULT)
  }

  const getStatusLabel = () => {
    switch (apiStatus) {
      case apiStatusConstants.PROCESS:
        return 'Process View'
      case apiStatusConstants.SUCCESS:
        return 'Success View'
      case apiStatusConstants.FAILURE:
        return 'Failure View'
      default:
        return 'Process View'
    }
  }

  const getPrimaryButtonLabel = () => {
    switch (apiStatus) {
      case apiStatusConstants.PROCESS:
        return 'Loading workspace...'
      case apiStatusConstants.SUCCESS:
        return 'Refresh insights'
      case apiStatusConstants.FAILURE:
        return 'Retry loading'
      default:
        return 'Refresh insights'
    }
  }

  const getSortLabel = () => {
    switch (sortOrder) {
      case filterConstants.A_TO_Z:
        return 'A to Z'
      case filterConstants.Z_TO_A:
        return 'Z to A'
      default:
        return 'Default'
    }
  }

  const getActiveFilterSummary = () => {
    const activeFilters = []

    if (selectedCity !== filterConstants.ALL) {
      activeFilters.push({
        label: `City: ${selectedCity}`,
        isActive: true,
      })
    }

    if (selectedCompany !== filterConstants.ALL) {
      activeFilters.push({
        label: `Company: ${selectedCompany}`,
        isActive: true,
      })
    }

    if (normalizedSearchInput !== '') {
      activeFilters.push({
        label: 'Search active',
        isActive: true,
      })
    }

    if (sortOrder !== filterConstants.DEFAULT) {
      activeFilters.push({
        label: `Sort: ${getSortLabel()}`,
        isActive: true,
      })
    }

    return activeFilters.length > 0
      ? activeFilters
      : [{ label: 'No active filters', isActive: false }]
  }

  const renderDirectoryTable = () => (
    <div className="buyers-table-wrap">
      <table className="buyers-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Location</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedFilteredBuyersData.map((buyer) => (
            <tr key={`row-${buyer.id}`}>
              <td>{buyer.name}</td>
              <td>{buyer.company?.name}</td>
              <td>{buyer.address?.city}</td>
              <td>{buyer.email}</td>
              <td>{buyer.phone}</td>
              <td>
                <div className="table-actions">
                  <Link className="table-action-button is-primary" to={`/user/${buyer.id}`}>
                    View Details
                  </Link>
                  <a className="table-action-button" href={`mailto:${buyer.email}`}>
                    <FiMail className="table-action-icon" aria-hidden="true" />
                    Contact
                  </a>
                  <Link className="table-action-button" to={`/user/${buyer.id}?view=analysis`}>
                    <FiBarChart2 className="table-action-icon" aria-hidden="true" />
                    Analyze
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const renderHeroSection = () => (
    <section className="hero-grid">
      <article className="panel-surface hero-copy-panel">
        <p className="eyebrow-text">Professional homepage flow</p>
        <h1 className="hero-title">
          Smart Buyer Intelligence Dashboard
        </h1>
        <p className="hero-description">
          Gain real-time visibility into buyer profiles, explore geographic
          distribution, and identify company-level opportunities across your
          ecosystem. This dashboard helps you make faster, data-driven
          decisions with clarity and precision.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="primary-button"
            onClick={onReload}
            disabled={apiStatus === apiStatusConstants.PROCESS}
          >
            <FiRefreshCw className="button-icon" aria-hidden="true" />
            {getPrimaryButtonLabel()}
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={resetFilters}
            disabled={apiStatus !== apiStatusConstants.SUCCESS || !hasActiveFilters}
          >
            <FiRotateCcw className="button-icon" aria-hidden="true" />
            Reset filters
          </button>
        </div>
      </article>
      <aside className="panel-surface hero-side-panel">
        <p className="side-panel-title">Executive Overview</p>
        <p className="side-panel-description">
          A consolidated snapshot of key buyer metrics, highlighting total
          profiles, company coverage, and city distribution across your
          dashboard segments.
        </p>
        <div className="overview-chip-row">
          <span className="overview-chip">{getStatusLabel()}</span>
          <span className="overview-chip">
            {apiStatus === apiStatusConstants.SUCCESS
              ? `${sortedFilteredBuyersData.length} profiles in view`
              : 'Preparing profile metrics'}
          </span>
        </div>
      </aside>
    </section>
  )

  const renderInsightsStrip = () => {
    const insightCards = [
      {
        label: 'Total Buyers',
        icon: FiUsers,
        value: totalBuyerCount > 0 ? totalBuyerCount : '--',
        detail: `${totalBuyerCount} Active buyers currently tracked`,
      },
      {
        label: 'Companies',
        icon: FiBriefcase,
        value: uniqueCompanyCount > 0 ? uniqueCompanyCount : '--',
        detail: `${uniqueCompanyCount} companies represented in this list`,
      },
      {
        label: 'Cities',
        icon: FiMapPin,
        value: uniqueCityCount > 0 ? uniqueCityCount : '--',
        detail: `${uniqueCityCount} cities covered across buyer profiles`,
      },
    ]

    return (
      <section className="insight-strip">
        {insightCards.map((card) => (
          <article key={card.label} className="panel-surface insight-card">
            <p className="insight-label insight-label-row">
              <card.icon className="insight-icon" aria-hidden="true" />
              {card.label}
            </p>
            <p className="insight-value">{card.value}</p>
            <p className="insight-detail">{card.detail}</p>
          </article>
        ))}
      </section>
    )
  }

  const renderProcessView = () => (
    <div className="state-card">
      <div className="loader-ring" />
      <div className="state-badge state-badge-process">Process</div>
      <h3 className="state-title">Loading buyer intelligence</h3>
      <p className="state-description">
        The workspace is fetching records and preparing the success dashboard.
      </p>
      <div className="loader-grid">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={`loader-${index}`} className="skeleton-card">
            <div className="skeleton-line skeleton-line-strong" />
            <div className="skeleton-line" />
            <div className="skeleton-line skeleton-line-short" />
          </div>
        ))}
      </div>
    </div>
  )

  const renderEmptyResults = () => (
    <div className="empty-results">
      <FiSearch className="state-illustration-icon" aria-hidden="true" />
      <div className="state-badge state-badge-empty">No matches</div>
      <h3 className="state-title">No buyers match this search</h3>
      <p className="state-description">
        Try a different name, email, city, or company keyword to widen the
        result set.
      </p>
    </div>
  )

  const renderSuccessView = () => (
    <div className="workspace-content">
      <div className="workspace-header">
        <div>
          <p className="eyebrow-text">Success</p>
          <h2 className="workspace-title">Buyer Directory</h2>
          <p className="workspace-description">
            Explore detailed buyer profiles with geographic distribution,
            contact data, and company insights to identify potential
            opportunities.
          </p>
        </div>
        <div className="workspace-controls">
          <div className="view-toggle-group" role="group" aria-label="Directory view mode">
            <button
              type="button"
              className={`view-toggle-button ${
                directoryView === directoryViewConstants.TABLE ? 'is-active' : ''
              }`}
              onClick={() => setDirectoryView(directoryViewConstants.TABLE)}
            >
              <FiList className="button-icon" aria-hidden="true" />
              Table
            </button>
            <button
              type="button"
              className={`view-toggle-button ${
                directoryView === directoryViewConstants.CARDS ? 'is-active' : ''
              }`}
              onClick={() => setDirectoryView(directoryViewConstants.CARDS)}
            >
              <FiGrid className="button-icon" aria-hidden="true" />
              Cards
            </button>
          </div>
          <button
            type="button"
            className="secondary-button"
            onClick={onReload}
          >
            <FiRefreshCw className="button-icon" aria-hidden="true" />
            Refresh data
          </button>
        </div>
      </div>

      <div
        className={`workspace-grid-layout ${
          directoryView === directoryViewConstants.TABLE
            ? 'workspace-grid-layout-table'
            : ''
        }`}
      >
        <div className="workspace-primary-column">
          <FiltertheUsers
            searchInput={searchInput}
            selectedCity={selectedCity}
            selectedCompany={selectedCompany}
            sortOrder={sortOrder}
            cityOptions={cityOptions}
            companyOptions={companyOptions}
            onChangeSearchInput={onChangeSearchInput}
            onChangeSelectedCity={onChangeSelectedCity}
            onChangeSelectedCompany={onChangeSelectedCompany}
            onChangeSortOrder={onChangeSortOrder}
            onResetFilters={resetFilters}
            hasActiveFilters={hasActiveFilters}
            isSearchActive={normalizedSearchInput !== ''}
            isCityActive={selectedCity !== filterConstants.ALL}
            isCompanyActive={selectedCompany !== filterConstants.ALL}
            isSortActive={sortOrder !== filterConstants.DEFAULT}
          />

          <div className="results-summary">
            Showing <span>{sortedFilteredBuyersData.length}</span> of{' '}
            <span>{buyersData.length}</span> buyer profiles.
          </div>
          {sortedFilteredBuyersData.length === 0 ? (
            renderEmptyResults()
          ) : directoryView === directoryViewConstants.TABLE ? (
            renderDirectoryTable()
          ) : (
            <div className="buyers-grid">
              {sortedFilteredBuyersData.map((buyer) => (
                <UserDetails key={buyer.id} user={buyer} />
              ))}
            </div>
          )}
        </div>

        <aside className="workspace-side-rail">
          <article className="workspace-rail-card">
            <p className="rail-card-label rail-label-row">
              <FiUsers className="rail-icon" aria-hidden="true" />
              Visible users
            </p>
            <p className="rail-card-value">{sortedFilteredBuyersData.length}</p>
            <p className="rail-card-text">
              Profiles currently matching your dashboard view.
            </p>
          </article>

          <article className="workspace-rail-card">
            <p className="rail-card-label rail-label-row">
              <FiRepeat className="rail-icon" aria-hidden="true" />
              Current sort
            </p>
            <p className="rail-card-value">{getSortLabel()}</p>
            <p className="rail-card-text">
              Alphabetical order applied to the current list.
            </p>
          </article>

          <article className="workspace-rail-card">
            <p className="rail-card-label rail-label-row">
              <FiFilter className="rail-icon" aria-hidden="true" />
              Applied filters
            </p>
            <div className="rail-chip-list">
              {getActiveFilterSummary().map(({ label, isActive }) => (
                <span
                  key={label}
                  className={`rail-chip ${isActive ? 'rail-chip-active' : 'rail-chip-muted'}`}
                >
                  {label}
                </span>
              ))}
            </div>
          </article>
        </aside>
      </div>
    </div>
  )

  const renderFailureView = () => (
    <div className="state-card">
      <div className="failure-icon">
        <FiAlertTriangle className="state-illustration-icon" aria-hidden="true" />
      </div>
      <div className="state-badge state-badge-failure">Failure</div>
      <h3 className="state-title">The buyer dashboard could not be loaded</h3>
      <p className="state-description">{errorMessage}</p>
      <button
        type="button"
        className="primary-button"
        onClick={onReload}
      >
        <FiTrendingUp className="button-icon" aria-hidden="true" />
        Try again
      </button>
    </div>
  )

  const renderActiveView = () => {
    switch (apiStatus) {
      case apiStatusConstants.PROCESS:
        return renderProcessView()
      case apiStatusConstants.SUCCESS:
        return renderSuccessView()
      case apiStatusConstants.FAILURE:
        return renderFailureView()
      default:
        return renderProcessView()
    }
  }

  return (
    <div className="home-page">
      <Header statusLabel={getStatusLabel()} />
      <main className="home-main">
        {renderHeroSection()}
        {renderInsightsStrip()}
        <section className="panel-surface workspace-panel">
          {renderActiveView()}
        </section>
      </main>
    </div>
  )
}

export default Home
