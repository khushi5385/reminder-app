import React, { useState } from 'react';
import { Container, Card, Form, Button, Image, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faCalendarAlt, faCog, faBell, faMoon, faSun, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import './Profile.css';

const Profile: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  
  // Mock user data - in a real app, this would come from your auth context or API
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    joinDate: 'January 2023',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random',
    completedTasks: 124,
    pendingTasks: 8,
    productivity: 87,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <Container className="profile-container">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="profile-card">
            <Card.Body className="text-center">
              <div className="avatar-container mb-3">
                <Image 
                  src={user.avatar} 
                  roundedCircle 
                  className="profile-avatar"
                  alt="Profile"
                />
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="edit-avatar-btn"
                >
                  <i className="fas fa-camera"></i>
                </Button>
              </div>
              
              <h3>{user.name}</h3>
              <p className="text-muted">{user.email}</p>
              <p className="text-muted">
                <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
                Member since {user.joinDate}
              </p>
              
              <div className="stats-container mb-4">
                <div className="stat-item">
                  <div className="stat-number">{user.completedTasks}</div>
                  <div className="stat-label">Tasks Done</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{user.pendingTasks}</div>
                  <div className="stat-label">In Progress</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{user.productivity}%</div>
                  <div className="stat-label">Productivity</div>
                </div>
              </div>
            </Card.Body>
          </Card>
          
          <Card className="mt-4">
            <Card.Header as="h5">Account Settings</Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Full Name</Form.Label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <FontAwesomeIcon icon={faUser} />
                    </span>
                    <Form.Control 
                      type="text" 
                      value={user.name}
                      onChange={(e) => {}} 
                    />
                  </div>
                </Form.Group>
                
                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email address</Form.Label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <FontAwesomeIcon icon={faEnvelope} />
                    </span>
                    <Form.Control 
                      type="email" 
                      value={user.email}
                      onChange={(e) => {}}
                      disabled
                    />
                  </div>
                </Form.Group>
                
                <div className="d-grid gap-2">
                  <Button variant="primary" type="submit">
                    Save Changes
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
          
          <Card className="mt-4">
            <Card.Header as="h5">Preferences</Card.Header>
            <Card.Body>
              <div className="preference-item">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <FontAwesomeIcon icon={darkMode ? faSun : faMoon} className="me-2" />
                    <span>{darkMode ? 'Light' : 'Dark'} Mode</span>
                  </div>
                  <Form.Check 
                    type="switch"
                    checked={darkMode}
                    onChange={() => setDarkMode(!darkMode)}
                  />
                </div>
              </div>
              
              <div className="preference-item">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <FontAwesomeIcon icon={faBell} className="me-2" />
                    <span>Push Notifications</span>
                  </div>
                  <Form.Check 
                    type="switch"
                    checked={notifications}
                    onChange={() => setNotifications(!notifications)}
                  />
                </div>
              </div>
              
              <div className="preference-item">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                    <span>Email Notifications</span>
                  </div>
                  <Form.Check 
                    type="switch"
                    checked={emailNotifications}
                    onChange={() => setEmailNotifications(!emailNotifications)}
                  />
                </div>
              </div>
            </Card.Body>
          </Card>
          
          <div className="d-grid gap-2 mt-4">
            <Button variant="outline-danger">
              <FontAwesomeIcon icon={faSignOutAlt} className="me-2" />
              Sign Out
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
