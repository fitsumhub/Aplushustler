const axios = require('axios');

async function testLargePayload() {
  const largeData = 'x'.repeat(2 * 1024 * 1024); // 2MB
  console.log('Testing 2MB payload directly to backend (port 5000)...');
  
  try {
    // We need a token first
    const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
      password: 'Fitsum',
      pin: '20209609'
    });
    const token = loginRes.data.token;
    
    const res = await axios.post('http://localhost:5000/api/apps', {
      id: 'test-large-' + Date.now(),
      name: 'Large App Test',
      description: largeData,
      rating: 5,
      earnings: 'test',
      icon: 'test',
      link: 'http://test.com',
      category: 'Test',
      paymentMethods: []
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    console.log('Success! Status:', res.status);
  } catch (err) {
    if (err.response) {
      console.error('Failed! Status:', err.response.status);
      console.error('Data:', err.response.data);
    } else {
      console.error('Error:', err.message);
    }
  }
}

testLargePayload();
