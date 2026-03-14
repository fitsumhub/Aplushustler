const API_URL = 'http://127.0.0.1:5000/api';

async function testAdmin() {
  console.log('Testing Admin Login...');
  try {
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'Fitsum', pin: '20209609' })
    });
    const loginData = await loginRes.json();
    console.log('Login Response:', loginData);
    
    if (loginData.token) {
        console.log('\nTesting apps fetch...');
        const appsRes = await fetch(`${API_URL}/apps`);
        const apps = await appsRes.json();
        console.log(`Successfully fetched ${apps.length} apps.`);

        console.log('\nTesting posts fetch...');
        const postsRes = await fetch(`${API_URL}/posts`);
        const posts = await postsRes.json();
        console.log(`Successfully fetched ${posts.length} posts.`);

        console.log('\nTesting categories fetch...');
        const catRes = await fetch(`${API_URL}/categories`);
        const categories = await catRes.json();
        console.log(`Successfully fetched ${categories.length} categories.`);
    }
  } catch (error) {
    console.error('Error testing admin API:', error);
  }
}

testAdmin();
