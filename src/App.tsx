import React, { useState, useEffect } from 'react';
import { Row, Col, Form, Button, Modal } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faCalendar, 
  faChartBar, 
  faUser, 
  faPlus,
  faBell,
  faSun,
  faMoon,
  faCheck,
  faEdit,
  faTrash
} from '@fortawesome/free-solid-svg-icons';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSound } from 'use-sound';
import moment from 'moment';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import pages
import Home from './pages/Home';
import CalendarPage from './pages/Calendar';
import Stats from './pages/Stats';
import Profile from './pages/Profile';

// Types
export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: string;
}

// For browser notifications
const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return false;
};

// Main App Component
function App() {
  // State for tasks
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('reminderTasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  // State for notification permission
  const [notificationPermission, setNotificationPermission] = useState<boolean>(false);
  
  // State for dark mode
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('darkMode');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });
  
  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      document.documentElement.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);
  
  // Request notification permission when app loads
  useEffect(() => {
    requestNotificationPermission().then(permission => {
      setNotificationPermission(permission);
    });
  }, []);
  
  // Add touch event handling for better mobile experience
  useEffect(() => {
    document.addEventListener('touchstart', () => {}, { passive: true });
    return () => {
      document.removeEventListener('touchstart', () => {});
    };
  }, []);
  
  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('reminderTasks', JSON.stringify(tasks));
  }, [tasks]);
  
  // State for task form
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [editTask, setEditTask] = useState<Task | null>(null);
  
  // Notification state
  const [notification, setNotification] = useState({
    show: false,
    title: '',
    message: ''
  });
  
  // Notification settings
  const [notificationSettings] = useState({
    browserNotifications: true,
    soundEnabled: true
  });

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Add a new task
  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;
    
    const newTask: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate || new Date().toISOString(),
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    
    setTasks(prev => [...prev, newTask]);
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('medium');
    setShowTaskModal(false);
    
    // Show notification
    showNotification('Task Added', `"${newTask.title}" has been added to your tasks`);
  };
  
  // Show notification
  const showNotification = (title: string, message: string) => {
    setNotification({ show: true, title, message });
    
    // Hide notification after 3 seconds
    setTimeout(() => {
      setNotification(prev => ({ ...prev, show: false }));
    }, 3000);
    
    // Show browser notification if enabled and permission granted
    if (notificationSettings.browserNotifications && notificationPermission) {
      new Notification(title, { body: message });
    }
  };

  return (
    <Router>
      <div className={`app ${darkMode ? 'dark-mode' : ''}`} data-theme={darkMode ? 'dark' : 'light'}>
        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  tasks={tasks} 
                  onAddTask={() => setShowTaskModal(true)}
                />
              } 
            />
            <Route 
              path="/calendar" 
              element={
                <CalendarPage 
                  tasks={tasks}
                  onSelectEvent={(event: any) => {
                    const task = tasks.find(t => t.id === event.id);
                    if (task) {
                      setEditTask(task);
                      setTitle(task.title);
                      setDescription(task.description || '');
                      setDueDate(task.dueDate);
                      setPriority(task.priority);
                      setShowTaskModal(true);
                    }
                  }}
                />
              } 
            />
            <Route 
              path="/stats" 
              element={<Stats tasks={tasks} />} 
            />
            <Route 
              path="/profile" 
              element={
                <Profile 
                  darkMode={darkMode}
                  onToggleDarkMode={toggleDarkMode}
                />
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        {/* Bottom Navigation */}
        <nav className="bottom-nav">
          <a href="/" className="nav-item">
            <FontAwesomeIcon icon={faHome} />
            <span>Home</span>
          </a>
          <a href="/calendar" className="nav-item">
            <FontAwesomeIcon icon={faCalendar} />
            <span>Calendar</span>
          </a>
          <div className="nav-item add-task" onClick={() => setShowTaskModal(true)}>
            <div className="add-button">
              <FontAwesomeIcon icon={faPlus} />
            </div>
          </div>
          <a href="/stats" className="nav-item">
            <FontAwesomeIcon icon={faChartBar} />
            <span>Stats</span>
          </a>
          <a href="/profile" className="nav-item">
            <FontAwesomeIcon icon={faUser} />
            <span>Profile</span>
          </a>
        </nav>
        
        {/* Add/Edit Task Modal */}
        <Modal 
          show={showTaskModal} 
          onHide={() => {
            setShowTaskModal(false);
            setEditTask(null);
            setTitle('');
            setDescription('');
            setDueDate('');
            setPriority('medium');
          }}
          centered
          className={darkMode ? 'dark-theme' : ''}
        >
          <Modal.Header closeButton>
            <Modal.Title>{editTask ? 'Edit Task' : 'Add New Task'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={addTask}>
              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task title"
                  required
                />
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Task description (optional)"
                />
              </Form.Group>
              
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Due Date</Form.Label>
                    <Form.Control 
                      type="datetime-local" 
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Priority</Form.Label>
                    <Form.Select 
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as 'high' | 'medium' | 'low')}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              
              <div className="d-flex justify-content-end gap-2 mt-4">
                <Button 
                  variant="secondary" 
                  onClick={() => {
                    setShowTaskModal(false);
                    setEditTask(null);
                    setTitle('');
                    setDescription('');
                    setDueDate('');
                    setPriority('medium');
                  }}
                >
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  {editTask ? 'Update Task' : 'Add Task'}
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>
        
        {/* Notification Toast */}
        {notification.show && (
          <div className={`notification-toast ${notification.show ? 'show' : ''}`}>
            <div className="notification-content">
              <h6>{notification.title}</h6>
              <p>{notification.message}</p>
            </div>
            <button 
              className="close-btn"
              onClick={() => setNotification(prev => ({ ...prev, show: false }))}
              aria-label="Close notification"
            >
              &times;
            </button>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
