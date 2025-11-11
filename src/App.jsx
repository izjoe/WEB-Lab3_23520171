import UserProfile from './UserProfile';
import Counter from './Counter';
import Login from './Login';
import Card from './Card';
import Accordion from './Accordion';
import TodoApp from './TodoApp';
import './App.css';

function App() {
  // User data for UserProfile components
  const user1 = {
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatarUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
    imageSize: 90,
  };

  const user2 = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatarUrl: 'https://i.imgur.com/MK3eW3As.jpg',
    imageSize: 90,
  };

  return (
    <div className="app-container">
      <h1>Introduction to React</h1>
      
      {/* Exercise 3 & 4: User Profiles wrapped in Card components */}
      <section className="section">
        <h2 className="section-title">Exercise 3-4: Props & Components</h2>
        <div className="profiles-grid">
          <Card title="User Profile - Light Theme">
            <UserProfile userData={user1} theme="light" />
          </Card>
          
          <Card title="User Profile - Dark Theme">
            <UserProfile userData={user2} theme="dark" />
          </Card>
        </div>
      </section>

      {/* Exercise 5: Counter Component */}
      <section className="section">
        <h2 className="section-title">Exercise 5: State Management</h2>
        <Card title="Interactive Counter">
          <Counter />
        </Card>
      </section>

      {/* Exercise 6: Login Form */}
      <section className="section">
        <h2 className="section-title">Exercise 6: Controlled Components</h2>
        <Card title="Login Form">
          <Login />
        </Card>
      </section>

      {/* Exercise 7: Accordion (Lifting State Up) */}
      <section className="section">
        <h2 className="section-title">Exercise 7: Lifting State Up</h2>
        <Accordion />
      </section>

      {/* Capstone Project: Todo App */}
      <section className="section">
        <h2 className="section-title">Capstone Project: Todo List Application</h2>
        <Card title="Interactive Todo List">
          <TodoApp />
        </Card>
      </section>
    </div>
  );
}

export default App;