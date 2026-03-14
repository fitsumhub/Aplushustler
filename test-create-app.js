const API_URL = 'http://localhost:5000/api';

async function testCreateApp() {
  console.log('Testing Admin Login...');
  try {
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'Fitsum', pin: '20209609' })
    });
    const loginData = await loginRes.json();
    console.log('Login successful.');
    
    if (loginData.token) {
        console.log('\nTesting App Creation...');
        
        const newAppPayload = {
            id: `a-${Date.now()}`,
            name: "Test Earning App",
            description: "A test description that is long enough.",
            rating: 4.5,
            earnings: "$10/day",
            icon: "🎮",
            link: "https://example.com/test",
            category: "Gaming",
            thumbnail: "/src/assets/premium/mpaisa.png",
            gradientClass: "from-blue-500 to-cyan-500",
            paymentMethods: ["PayPal", "USDT"]
        };

        const createRes = await fetch(`${API_URL}/apps`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${loginData.token}`
            },
            body: JSON.stringify(newAppPayload)
        });
        
        if (createRes.ok) {
            const createdApp = await createRes.json();
            console.log('✅ App successfully created in MongoDB!');
            console.log(createdApp);
        } else {
            console.error('Failed to create app:', await createRes.text());
        }
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

testCreateApp();
