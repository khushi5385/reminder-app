import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faCalendarAlt, faChartBar, faCog, faCheck, faPlus } from '@fortawesome/free-solid-svg-icons';
import './Home.css';

interface HomeProps {
  tasks: any[];
  onAddTask: () => void;
}

const Home: React.FC<HomeProps> = ({ tasks, onAddTask }) => {
  const pendingTasks = tasks.filter(task => !task.completed).length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const highPriorityTasks = tasks.filter(task => task.priority === 'high' && !task.completed).length;

  return (
    <Container className="home-container">
      <div className="welcome-section">
        <h2>Hello, User!</h2>
        <p>What would you like to do today?</p>
      </div>
      
      <div className="quick-stats">
        <Row>
          <Col md={3} sm={6} className="mb-3">
            <Card className="stat-card pending">
              <Card.Body>
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faBell} />
                </div>
                <h3>{pendingTasks}</h3>
                <p>Pending Tasks</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <Card className="stat-card completed">
              <Card.Body>
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faCheck} />
                </div>
                <h3>{completedTasks}</h3>
                <p>Completed</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <Card className="stat-card priority">
              <Card.Body>
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faBell} />
                </div>
                <h3>{highPriorityTasks}</h3>
                <p>High Priority</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <Card className="stat-card add-new" onClick={onAddTask}>
              <Card.Body>
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faPlus} />
                </div>
                <h3>+</h3>
                <p>Add New Task</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
      
      <div className="recent-tasks mt-4">
        <h4>Recent Tasks</h4>
        {tasks.slice(0, 3).map(task => (
          <Card key={task.id} className="mb-2">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className={`mb-0 ${task.completed ? 'completed-task' : ''}`}>
                  {task.title}
                </h6>
                <small className="text-muted">
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </small>
              </div>
              <span className={`badge bg-${getPriorityBadgeColor(task.priority)}`}>
                {task.priority}
              </span>
            </Card.Body>
          </Card>
        ))}
      </div>
    </Container>
  );
};

const getPriorityBadgeColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'danger';
    case 'medium': return 'warning';
    case 'low': return 'info';
    default: return 'secondary';
  }
};

export default Home;
