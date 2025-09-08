import React from 'react';
import { Form, Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faMoon, faSun, faVolumeUp } from '@fortawesome/free-solid-svg-icons';
import './Settings.css';

interface SettingsProps {
  notificationSettings: {
    browserNotifications: boolean;
    soundEnabled: boolean;
  };
  darkMode: boolean;
  notificationPermission: boolean;
  onToggleNotificationSetting: (setting: 'browserNotifications' | 'soundEnabled') => void;
  onToggleDarkMode: () => void;
  onRequestPermission: () => Promise<void>;
}

const Settings: React.FC<SettingsProps> = ({
  notificationSettings,
  darkMode,
  notificationPermission,
  onToggleNotificationSetting,
  onToggleDarkMode,
  onRequestPermission
}) => {
  return (
    <div className="settings-container">
      <h3 className="settings-title">App Settings</h3>
      
      <Card className="settings-card">
        <Card.Body>
          <h5>Appearance</h5>
          <div className="setting-item">
            <div className="setting-label">
              <FontAwesomeIcon icon={darkMode ? faMoon : faSun} />
              <span>Dark Mode</span>
            </div>
            <Form.Check 
              type="switch"
              id="dark-mode-switch"
              checked={darkMode}
              onChange={onToggleDarkMode}
              className="setting-control"
            />
          </div>
        </Card.Body>
      </Card>
      
      <Card className="settings-card">
        <Card.Body>
          <h5>Notifications</h5>
          <div className="setting-item">
            <div className="setting-label">
              <FontAwesomeIcon icon={faBell} />
              <span>Browser Notifications</span>
            </div>
            <Form.Check 
              type="switch"
              id="browser-notifications-switch"
              checked={notificationSettings.browserNotifications && notificationPermission}
              onChange={notificationPermission ? 
                () => onToggleNotificationSetting('browserNotifications') : 
                onRequestPermission}
              className="setting-control"
              disabled={!notificationPermission}
            />
          </div>
          
          <div className="setting-item">
            <div className="setting-label">
              <FontAwesomeIcon icon={faVolumeUp} />
              <span>Sound Notifications</span>
            </div>
            <Form.Check 
              type="switch"
              id="sound-enabled-switch"
              checked={notificationSettings.soundEnabled}
              onChange={() => onToggleNotificationSetting('soundEnabled')}
              className="setting-control"
            />
          </div>
        </Card.Body>
      </Card>
      
      <div className="app-info">
        <h5>About</h5>
        <p>Reminder App v1.0.0</p>
        <p>A simple and effective task reminder application</p>
      </div>
    </div>
  );
};

export default Settings;