import './index.css'
import { FiActivity, FiGrid } from 'react-icons/fi'

const Header = ({ statusLabel }) => {
  return (
    <header className="top-bar">
      <div className="brand-group">
        <div className="brand-mark">
          <FiGrid className="brand-mark-icon" aria-hidden="true" />
        </div>
        <div>
          <p className="header-eyebrow">BuyerForeSight</p>
          <h1 className="brand-title">Buyer intelligence workspace</h1>
        </div>
      </div>
      <div className="status-pill">
        <FiActivity className="status-pill-icon" aria-hidden="true" />
        {statusLabel}
      </div>
    </header>
  )
}

export default Header
