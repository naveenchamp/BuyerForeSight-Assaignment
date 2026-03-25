import './index.css'
import {
  FiBriefcase,
  FiMapPin,
  FiRepeat,
  FiRotateCcw,
  FiSearch,
  FiSliders,
} from 'react-icons/fi'

const sortOptions = [
  { value: 'DEFAULT', label: 'Default order' },
  { value: 'A_TO_Z', label: 'Name: A to Z' },
  { value: 'Z_TO_A', label: 'Name: Z to A' },
]

const FiltertheUsers = ({
  searchInput,
  selectedCity,
  selectedCompany,
  sortOrder,
  cityOptions,
  companyOptions,
  onChangeSearchInput,
  onChangeSelectedCity,
  onChangeSelectedCompany,
  onChangeSortOrder,
  onResetFilters,
  hasActiveFilters,
  isSearchActive,
  isCityActive,
  isCompanyActive,
  isSortActive,
}) => {
  return (
    <section className={`filters-panel ${hasActiveFilters ? 'filters-panel-active' : ''}`}>
      <div className="filters-header">
        <div>
          <p className="filters-eyebrow">FiltertheUsers</p>
          <h4 className="filters-title">
            <FiSliders className="filters-title-icon" aria-hidden="true" />
            Refine the buyer list
          </h4>
          <p className="filters-description">
            Search stays in the main container while the filters sit beside it.
          </p>
        </div>
      </div>

      <div className="filters-layout">
        <div className={`search-container ${isSearchActive ? 'is-active' : ''}`}>
          <label
            className={`filter-field filter-field-search ${isSearchActive ? 'is-active' : ''}`}
            htmlFor="buyerSearch"
          >
            <span className="filter-label filter-label-row">
              <FiSearch className="filter-label-icon" aria-hidden="true" />
              Search buyers
            </span>
            <div className="search-input-wrap">
              <FiSearch className="search-input-icon" aria-hidden="true" />
              <input
                id="buyerSearch"
                type="search"
                className="filter-input filter-input-search"
                value={searchInput}
                onChange={onChangeSearchInput}
                placeholder="Search by name, city, company, or email"
              />
            </div>
          </label>
          <div className="search-hint-row">
            <span className={`search-hint-chip ${isSearchActive ? 'is-active' : ''}`}>Name</span>
            <span className={`search-hint-chip ${isSearchActive ? 'is-active' : ''}`}>Email</span>
            <span className={`search-hint-chip ${isCityActive ? 'is-active' : ''}`}>City</span>
            <span className={`search-hint-chip ${isCompanyActive ? 'is-active' : ''}`}>
              Company
            </span>
          </div>
        </div>

        <aside className="filters-aside">
          <label className={`filter-field ${isCityActive ? 'is-active' : ''}`} htmlFor="buyerCity">
            <span className="filter-label filter-label-row">
              <FiMapPin className="filter-label-icon" aria-hidden="true" />
              City
            </span>
            <select
              id="buyerCity"
              className="filter-select"
              value={selectedCity}
              onChange={onChangeSelectedCity}
            >
              <option value="ALL">All cities</option>
              {cityOptions.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </label>

          <label
            className={`filter-field ${isCompanyActive ? 'is-active' : ''}`}
            htmlFor="buyerCompany"
          >
            <span className="filter-label filter-label-row">
              <FiBriefcase className="filter-label-icon" aria-hidden="true" />
              Company
            </span>
            <select
              id="buyerCompany"
              className="filter-select"
              value={selectedCompany}
              onChange={onChangeSelectedCompany}
            >
              <option value="ALL">All companies</option>
              {companyOptions.map((company) => (
                <option key={company} value={company}>
                  {company}
                </option>
              ))}
            </select>
          </label>

          <label className={`filter-field ${isSortActive ? 'is-active' : ''}`} htmlFor="buyerSortOrder">
            <span className="filter-label filter-label-row">
              <FiRepeat className="filter-label-icon" aria-hidden="true" />
              Sort by name
            </span>
            <select
              id="buyerSortOrder"
              className="filter-select"
              value={sortOrder}
              onChange={onChangeSortOrder}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="filters-reset-button"
            onClick={onResetFilters}
            disabled={!hasActiveFilters}
          >
            <FiRotateCcw className="filters-reset-icon" aria-hidden="true" />
            Reset filters
          </button>
        </aside>
      </div>
    </section>
  )
}

export default FiltertheUsers
