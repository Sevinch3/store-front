import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import './StatCard.css';

/**
 * `icon` — lucide komponent (masalan `<Wallet size={24}/>`), matn emas.
 * `trend` — foiz raqami (masalan 12.4); ijobiy/manfiy ekanligiga qarab
 * `isGrowth` avtomatik aniqlanadi, lekin xohlasa qo'lda ham berish mumkin.
 */
const StatCard = ({ title, value, icon, trend, isGrowth }) => {
  const growth = isGrowth ?? (typeof trend === 'number' ? trend >= 0 : true);
  return (
    <div className="stat-card glass-panel">
      <div className="stat-icon-wrapper">
        <span className="stat-icon">{icon}</span>
      </div>
      <div className="stat-content">
        <h3 className="stat-title">{title}</h3>
        <div className="stat-value">{value}</div>
        {(trend || trend === 0) && (
          <div className={`stat-trend ${growth ? 'growth' : 'decline'}`}>
            {growth ? <ArrowUp size={13} /> : <ArrowDown size={13} />} {Math.abs(trend)}%
            <span className="trend-text"> o'tgan oydan</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
