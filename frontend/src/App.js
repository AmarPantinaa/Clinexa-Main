import React, { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      alert(`Login i suksesshëm!\nEmail: ${email}`);
    } else {
      alert('Ju lutemi plotësoni të gjitha fushat!');
    }
  };

  // pathi per foto
  const backgroundImage = process.env.PUBLIC_URL + '/backgroundlogin.webp';
//css 
  const styles = {
    
    container: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      padding: '20px'
    },
    box: {
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '35px',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
      maxWidth: '400px',
      width: '100%',
      backdropFilter: 'blur(5px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    title: {
      textAlign: 'center',
      color: '#2563eb',
      marginBottom: '10px',
      fontSize: '28px',
      fontWeight: 'bold'
    },
    subtitle: {
      textAlign: 'center',
      color: '#4b5563',
      marginBottom: '30px',
      fontSize: '16px'
    },
    input: {
      width: '100%',
      padding: '14px',
      margin: '12px 0',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '16px',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      transition: 'all 0.3s'
    },
    button: {
      width: '100%',
      padding: '16px',
      background: 'linear-gradient(to right, #2563eb, #1d4ed8)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: 'bold',
      marginTop: '20px',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    label: {
      color: '#374151',
      fontWeight: '600',
      fontSize: '14px',
      display: 'block',
      marginBottom: '5px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h1 style={styles.title}>🦷 Clinexa</h1>
        <p style={styles.subtitle}>Hyrë në sistemin e Clinexa</p>
        
        <form onSubmit={handleSubmit}>
          <div>
            <label style={styles.label}>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              style={styles.input}
              onFocus={(e) => {
                e.target.style.borderColor = '#2563eb';
                e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.boxShadow = 'none';
              }}
              required
            />
          </div>
          
          <div>
            <label style={styles.label}>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Shkruani password-in"
              style={styles.input}
              onFocus={(e) => {
                e.target.style.borderColor = '#2563eb';
                e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.boxShadow = 'none';
              }}
              required
            />
          </div>
          
          <button 
            type="submit" 
            style={styles.button}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 5px 15px rgba(37, 99, 235, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Hyr në Sistem
          </button>
        </form>
        
        <div style={{
          textAlign: 'center', 
          marginTop: '25px', 
          fontSize: '14px',
          borderTop: '1px solid #e5e7eb',
          paddingTop: '15px'
        }}>
          <p style={{color: '#6b7280', marginBottom: '8px'}}>
            Nuk keni llogari? 
            <a 
              href="#register" 
              style={{
                color: '#2563eb', 
                textDecoration: 'none',
                fontWeight: '500',
                marginLeft: '5px'
              }}
              onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
              onMouseOut={(e) => e.target.style.textDecoration = 'none'}
            >
              Kërko regjistrim
            </a>
          </p>
          <p style={{
            fontSize: '12px', 
            color: '#9ca3af',
            marginTop: '10px'
          }}>
            © 2026 Clinexa Dental Clinic
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;