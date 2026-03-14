const API_URL = 'http://localhost:5000/api';

async function testCreatePost() {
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
        console.log('\nTesting Post Creation (like A Plus Hustler)...');
        
        const newPostPayload = {
            id: `p-${Date.now()}`,
            title: "How to Earn $50/Week Translating Documents in Ethiopia",
            slug: `translate-ethiopia-${Date.now()}`,
            excerpt: "Discover the best platform for Amharic translators to earn consistent USD daily. Complete guide inside.",
            content: "## The Secret Platform\nForget Upwork and Fiverr where the competition is too high. If you know Amharic and English, you can start earning today on Stepes or ProZ. \n\n### Step-by-Step\n1. Register as a translator.\n2. Pass the basic grammar test.\n3. Take instant jobs that pay $0.05 per word!\n\nThis is one of the easiest ways for Ethiopian students to make money online with zero investment.",
            category: "online-jobs",
            featuredImage: "https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?auto=format&fit=crop&q=80&w=1000",
            author: "A Plus Hustler",
            date: new Date().toISOString().split('T')[0],
            readTime: "5 min read",
            tags: ["translation", "online jobs", "students", "ethiopia"],
            featured: true
        };

        const createRes = await fetch(`${API_URL}/posts`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${loginData.token}`
            },
            body: JSON.stringify(newPostPayload)
        });
        
        if (createRes.ok) {
            const createdPost = await createRes.json();
            console.log('✅ Post successfully created in MongoDB!');
            console.log(createdPost);
            
            console.log('\nVerifying total post count...');
            const getRes = await fetch(`${API_URL}/posts`);
            const allPosts = await getRes.json();
            console.log(`Current total posts in DB: ${allPosts.length}`);
        } else {
            console.error('Failed to create post:', await createRes.text());
        }
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

testCreatePost();
