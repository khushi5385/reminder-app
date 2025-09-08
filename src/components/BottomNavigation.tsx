import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTasks, faPlus, faBell, faCog } from '@fortawesome/free-solid-svg-icons';
import './BottomNavigation.css';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="bottom-navigation">
      <div 
        className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`}
        onClick={() => onTabChange('tasks')}
      >
        <FontAwesomeIcon icon={faTasks} />
        <span>Tasks</span>
      </div>
      <div 
        className={`nav-item ${activeTab === 'add' ? 'active' : ''}`}
        onClick={() => onTabChange('add')}
      >
        <FontAwesomeIcon icon={faPlus} />
        <span>Add</span>
      </div>
      <div 
        className={`nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
        onClick={() => onTabChange('notifications')}
      >
        <FontAwesomeIcon icon={faBell} />
        <span>Alerts</span>
      </div>
      <div 
        className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
        onClick={() => onTabChange('settings')}
      >
        <FontAwesomeIcon icon={faCog} />
        <span>Settings</span>
      </div>
    </div>
  );
};

export default BottomNavigation;