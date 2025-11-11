import { useState } from 'react';

function Login() {
  // Single state object for managing multiple form fields
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  // Generic handleChange function that works for all inputs
  // Uses the 'name' attribute to determine which field to update
  const handleChange = (event) => {
    const { name, value } = event.target;
    
    setFormData(prevData => ({
      ...prevData,        // Spread previous state
      [name]: value       // Update specific field using computed property name
    }));
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent page reload
    
    console.log('Form submitted with data:', formData);
    
    // Optional: Clear form after submission
    // setFormData({ username: '', password: '' });
    
    alert(`Login attempted with username: ${formData.username}`);
  };

  return (
    <div className="login-container">
      <h2>Login Form</h2>
      
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter username"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            required
          />
        </div>

        <button type="submit" className="btn btn-submit">
          Login
        </button>
      </form>

      {/* Display current form data for verification */}
      <div className="form-preview">
        <h3>Current Form Values:</h3>
        <p><strong>Username:</strong> {formData.username || '(empty)'}</p>
        <p><strong>Password:</strong> {formData.password ? '•'.repeat(formData.password.length) : '(empty)'}</p>
      </div>
    </div>
  );
}

export default Login;