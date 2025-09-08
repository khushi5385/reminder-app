import React from 'react';
import { Container, Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faClock, faFire, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
import './Stats.css';

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

interface StatsProps {
  tasks: any[];
}

const Stats: React.FC<StatsProps> = ({ tasks }) => {
  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // Priority distribution
  const highPriority = tasks.filter(task => task.priority === 'high').length;
  const mediumPriority = tasks.filter(task => task.priority === 'medium').length;
  const lowPriority = tasks.filter(task => task.priority === 'low').length;
  
  // Completion by priority
  const completedHigh = tasks.filter(task => task.priority === 'high' && task.completed).length;
  const completedMedium = tasks.filter(task => task.priority === 'medium' && task.completed).length;
  const completedLow = tasks.filter(task => task.priority === 'low' && task.completed).length;

  // Doughnut chart data
  const priorityData = {
    labels: ['High', 'Medium', 'Low'],
    datasets: [
      {
        data: [highPriority, mediumPriority, lowPriority],
        backgroundColor: ['#ff6b6b', '#ffd93d', '#6c5ce7'],
        borderWidth: 0,
      },
    ],
  };

  // Bar chart data
  const completionData = {
    labels: ['High', 'Medium', 'Low'],
    datasets: [
      {
        label: 'Completed',
        data: [completedHigh, completedMedium, completedLow],
        backgroundColor: '#00b894',
      },
      {
        label: 'Pending',
        data: [
          highPriority - completedHigh,
          mediumPriority - completedMedium,
          lowPriority - completedLow
        ],
        backgroundColor: '#dfe6e9',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  return (
    <Container className="stats-container">
      <h2>Task Statistics</h2>
      
      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <div className="stat-icon total">
                <FontAwesomeIcon icon={faCheck} />
              </div>
              <h3>{totalTasks}</h3>
              <p>Total Tasks</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <div className="stat-icon completed">
                <FontAwesomeIcon icon={faCheck} />
              </div>
              <h3>{completedTasks}</h3>
              <p>Completed</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <div className="stat-icon pending">
                <FontAwesomeIcon icon={faClock} />
              </div>
              <h3>{pendingTasks}</h3>
              <p>Pending</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="stat-card">
            <Card.Body>
              <div className="stat-icon rate">
                <FontAwesomeIcon icon={faFire} />
              </div>
              <h3>{completionRate}%</h3>
              <p>Completion Rate</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6} className="mb-3">
          <Card className="chart-card">
            <Card.Body>
              <Card.Title>Task Distribution by Priority</Card.Title>
              <div className="chart-container">
                <Doughnut data={priorityData} options={options} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-3">
          <Card className="chart-card">
            <Card.Body>
              <Card.Title>Completion by Priority</Card.Title>
              <div className="chart-container">
                <Bar data={completionData} options={options} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Tasks Due Soon</Card.Title>
              {tasks
                .filter(task => !task.completed)
                .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                .slice(0, 3)
                .map(task => (
                  <div key={task.id} className="due-soon-item">
                    <div>
                      <h6>{task.title}</h6>
                      <small className="text-muted">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </small>
                    </div>
                    <span className={`badge bg-${getPriorityBadgeColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                ))}
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Productivity</Card.Title>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>This Week</span>
                  <span>60%</span>
                </div>
                <ProgressBar now={60} variant="success" />
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>This Month</span>
                  <span>75%</span>
                </div>
                <ProgressBar now={75} variant="info" />
              </div>
              <div>
                <div className="d-flex justify-content-between mb-1">
                  <span>All Time</span>
                  <span>82%</span>
                </div>
                <ProgressBar now={82} variant="primary" />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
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

export default Stats;
