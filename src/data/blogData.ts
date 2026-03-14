import imgEarningApps from "@/assets/blog-earning-apps.jpg";
import imgFreelancing from "@/assets/blog-freelancing.jpg";
import imgDataSaving from "@/assets/blog-data-saving.jpg";
import imgCrypto from "@/assets/blog-crypto.jpg";
import imgStudentJobs from "@/assets/blog-student-jobs.jpg";
import imgBinanceP2p from "@/assets/blog-binance-p2p.jpg";



export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  featuredImage: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
  thumbnailText?: string;
}

export interface EarningApp {
  id: string;
  name: string;
  description: string;
  rating: number;
  earnings: string;
  icon: string;
  link: string;
  category: string;
  thumbnail?: string;
  gradientClass?: string;
  paymentMethods?: string[];
  thumbnailText?: string;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
}

export const categories: Category[] = [
  { name: "Earning Apps", slug: "earning-apps", description: "Discover the best apps to earn money online in Ethiopia" },
  { name: "Online Jobs", slug: "online-jobs", description: "Find legitimate online jobs and side hustles" },
  { name: "Internet Tips", slug: "internet-tips", description: "Save data and browse smarter in Ethiopia" },
  { name: "Crypto Guides", slug: "crypto-guides", description: "Learn cryptocurrency basics for beginners" },
];

export const blogPosts: BlogPost[] = [
  {
    id: "p1",
    title: "Buzzer Fan Deep Dive: How to Earn $15+ Weekly from Sports Videos",
    slug: "buzzer-fan-comprehensive-guide",
    excerpt: "Master the Buzzer Fan ecosystem. From video views to referral tiers, we explain exactly how to maximize your USD earnings.",
    content: `
## What is Buzzer Fan?
Buzzer Fan is a revolutionary sports-centric social media platform that bridges the gap between entertainment and earning. Unlike traditional social media where only top creators get paid, Buzzer Fan allows every active user in Ethiopia to build a consistent income stream by simply participating in the sports community.

### Detailed Earning Methods
1. **The Viewer Strategy:** By watching curated sports highlights (similar to the TikTok experience), you earn points that convert to USD. The key is consistency; watching at least 15-20 minutes daily triggers the maximum 'Engagement Bonus'.
2. **The Creator Strategy:** Uploading high-quality sports moments, football highlights, or commentary can earn you **$0.10 per 1,000 views**. Viral content in the sports niche is easily achievable given the high passion for football in Ethiopia.
3. **The Referral Program:** This is the fastest way to earn. You receive **$0.15 for every friend** who joins and verifies their account.

### Step-by-Step Setup:
- **Download:** Use the official link to ensure you get the regional bonus: [Buzzer Fan Official](https://app.buzzerfan.com/referral-invite/rs1fa1a539b1944f67b4960f575e3face4)
- **Account Verification:** Use a valid email and phone number.
- **Bonus Trigger:** Enter the Refer Code **5390F5** immediately after signing up to unlock your first $0.50 starter balance.

### Pro Tip for Ethiopians:
Link your Bybit or Binance USDT (BEP20) address for the lowest withdrawal fees and fastest payout times. Withdrawals are usually processed within 24-48 hours.
    `,
    category: "earning-apps",
    featuredImage: imgEarningApps,
    author: "A Plus Hustler",
    date: "2026-03-13",
    readTime: "8 min read",
    tags: ["buzzer", "passive income", "sports", "ethiopia"],
    featured: true,
  },
  {
    id: "p2",
    title: "Me Pass (MEC) Mastery: Earning & Trading $6 Tokens in Ethiopia",
    slug: "me-pass-mec-ultimate-guide",
    excerpt: "MEC tokens are valued at $6 each. Our guide explains the verification process and how to use the P2P market to withdraw your earnings.",
    content: `
## The Value of MEC
The MEC token is the backbone of the Me Pass ecosystem, currently trading at a premium value of roughly **$6 per token**. For users in Ethiopia, this represents one of the highest-value-per-action opportunities available online today.

### The Critical Verification Process (KYC)
To prevent fraud and maintain token value, Me Pass requires strict verification. Follow these steps exactly:
1. **Level 1 (Basic):** Complete the automated face scan (Liveness check). This takes 2 minutes.
2. **Level 2 (Identity):** Upload a clear photo of your National ID, Passport, or Kebele ID. **Important:** Ensure there is no glare on the ID card.
3. **Approval:** Once approved (usually within 3-6 hours), you will receive a **0.1 MEC bonus** and access to full referral rewards.

### How to Maximize Rewards:
- **Daily Check-ins:** Open the app every 24 hours to collect small MEC portions.
- **Referral Tiers:** Earn MEC for every successful KYC-verified referral. Using code **x4ccdp3m** ensures you are placed in a high-reward earning pool.

### How to Withdraw (P2P Trading):
Me Pass has an internal P2P (Peer-to-Peer) market. You can sell your MEC directly to other users for USDT or sometimes local ETB transfers. Always check the current market rate inside the 'Trade' tab before selling.

**Get Started:** [Me Pass Official App](https://i.mec.me/en-US?c=x4ccdp3m)
*Use Invite Code: **x4ccdp3m***
    `,
    category: "crypto-guides",
    featuredImage: imgCrypto,
    author: "A Plus Hustler",
    date: "2026-03-13",
    readTime: "10 min read",
    tags: ["crypto", "mec", "trading", "side hustle"],
  },
  {
    id: "p4",
    title: "Honeygain & JumpTask: The Science of Idle Passive Income",
    slug: "honeygain-jumptask-passive-income-guide",
    excerpt: "Learn how to turn your unused data into a $20/month revenue stream using the Honeygain/JumpTask integration.",
    content: `
## How it Works
Honeygain is a crowdsourced network used by companies for SEO, brand protection, and ad verification. By running the app in the background, you are essentially 'renting out' your unused internet bandwidth.

### Why You MUST Use JumpTask Mode:
When you first open Honeygain, you'll be offered a choice between 'Honeygain Mode' and 'JumpTask Mode'. We highly recommend **JumpTask Mode** for these reasons:
- **Zero Withdrawal Minimum:** Withdraw your earnings at any time, even if you've only earned $0.50.
- **10% Bonus:** You earn 10% more credits just for using the JumpTask wallet.
- **Lower Fees:** Withdrawals via the JMPT token on the BSC network cost pennies compared to the $1-2 fees for PayPal or Bitcoin withdrawals.

### Extra Earning Strategies:
1. **Content Delivery (CD):** If you are on a laptop or PC with a stable fiber connection, enable Content Delivery. This pays a significantly higher hourly rate for sharing your connection.
2. **Micro-Tasks:** Visit the JumpTask dashboard to find exclusive tasks like watching YouTube videos, searching Google terms, or testing websites. These can add $0.50 - $1.00 to your daily total.

**Join the Network:** [Claim $5 Signup Bonus Here](https://join.honeygain.com/FITSU21037)
    `,
    category: "internet-tips",
    featuredImage: imgDataSaving,
    author: "A Plus Hustler",
    date: "2026-03-13",
    readTime: "9 min read",
    tags: ["passive income", "internet", "tech tips"],
  },
  {
    id: "p5",
    title: "Hifami: A Real Fast-Cash App for Ethiopian Students",
    slug: "hifami-full-review-withdrawal-proof",
    excerpt: "We explain exactly why Hifami is the most convenient app for small, frequent payouts in Ethiopia.",
    content: `
## Why Hifami is Different
Most earning apps require you to work for weeks to reach a $10 or $20 withdrawal limit. Hifami shatters this by offering a **$0.10 minimum withdrawal**. This makes it perfect for students who need quick mobile card top-ups or small USDT amounts.

### The Reward Ecosystem:
- **Signup Bonus:** $0.10 (Enough to withdraw immediately to test the app!)
- **Referral Commission:** $0.15 per active user.
- **Daily Performance:** By completing simple visual tasks and offers, a dedicated user can reach $2-$5 daily.

### Is it Professional?
Yes. Hifami has established themselves as a fast-payout leader by automating their withdrawal backend. When you request a payout to your Binance or OKX UID, the funds often arrive within 12 hours.

### Getting Started:
1. Download the app: [Hifami Official App](https://s.hifamiapp.com/1/QZcAmAUEj)
2. Verify your email to unlock the withdrawal tab.
3. Complete the 'Newbie Tasks' to get your first $0.10 bonus.
    `,
    category: "earning-apps",
    featuredImage: imgFreelancing,
    author: "A Plus Hustler",
    date: "2026-03-13",
    readTime: "6 min read",
    tags: ["fast cash", "side hustle", "students"],
  },
  {
    id: "p6",
    title: "Jolly Cash: Maximizing the 6,000 Point Starter Bonus",
    slug: "jolly-cash-advanced-strategy",
    excerpt: "Don't leave money on the table. Use our Referral Code 1547719 and follow these steps to reach the $5 payout mark in record time.",
    content: `
## The Power of the Offerwall
Jolly Cash isn't just one game; it's a gateway to hundreds of high-paying offers from partners like AyetStudio, AdGem, and RevLum. These companies pay for user testing and engagement.

### Professional Strategy for Speed:
1. **Claim the Referral Bonus:** During registration, you MUST enter the code **1547719**. This grants you **6,000 Points** instantly. Without this, you start at zero.
2. **The 'Easy Win' Tasks:** Look for the 'Install & Open' tasks in the offerwall. These pay smaller amounts (500-1000 points) but take only 30 seconds to complete.
3. **The 'High Value' Games:** Choose games that offer rewards for reaching Level 10 or 20. These can pay anywhere from 50,000 to 200,000 points ($5 - $20).

### Withdrawals and Proof:
Jolly Cash has a $5 minimum withdrawal limit. They support payouts via Binance Pay, USDT, and PayPal. 

**Join the Community:** [Jolly Cash Registration](https://jollycash.co?inviteCode=1547719&channelCode=h3UFVM)
*Referral Code: **1547719***
    `,
    category: "online-jobs",
    featuredImage: imgStudentJobs,
    author: "A Plus Hustler",
    date: "2026-03-13",
    readTime: "7 min read",
    tags: ["offerwall", "bonus", "make money online"],
  },
  {
    id: "2",
    title: "How to Start Freelancing from Ethiopia in 2026",
    slug: "start-freelancing-ethiopia-2026",
    excerpt: "Complete guide to launching your freelancing career from Ethiopia. Platforms, skills, and payment methods explained.",
    content: `
## Why Freelancing?

Freelancing offers Ethiopians the opportunity to earn in foreign currencies while working from home. The global freelancing market continues to grow, and skills like coding, writing, and design are in high demand.

![Freelancing from Ethiopia](https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000)

## Best Freelancing Platforms

### 1. Upwork
The largest freelancing platform with diverse job categories. Perfect for experienced professionals. [Join Upwork](https://www.upwork.com/)

### 2. Fiverr
Great for beginners — start selling services ("gigs") starting from $5. [Start on Fiverr](https://www.fiverr.com/)

### 3. Freelancer.com
Bid on projects that match your skills. A bit more competitive but rewarding.

## In-Demand Skills for Ethiopians
- **Web Development**: React, Next.js, and WordPress.
- **Graphic Design**: Logo design and social media kits.
- **Content Writing**: SEO articles and blog posts.
- **Virtual Assistance**: Data entry and email management.

![Modern Skills](https://images.unsplash.com/photo-1542744094-3a56cbed3f00?auto=format&fit=crop&q=80&w=1000)

## Getting Started
1. Choose a platform that fits your skill level.
2. Create a professional profile with a clear photo.
3. Start with competitive pricing to gain your first reviews.
4. Build your reputation and collect positive testimonials.
5. Gradually increase your rates as you become more experienced.

## Pro Tips
- Focus on one "niche" skill initially.
- Build a portfolio on [GitHub](https://github.com) or Behance.
- Respond quickly to client inquiries.
- Always deliver quality work on time.
    `,
    category: "online-jobs",
    featuredImage: imgFreelancing,
    author: "A Plus Hustler",
    date: "2026-02-25",
    readTime: "10 min read",
    tags: ["freelancing", "online jobs", "ethiopia"],
    featured: true,
  },
  {
    id: "3",
    title: "Save Mobile Data in Ethiopia: 15 Proven Tips",
    slug: "save-mobile-data-ethiopia",
    excerpt: "Learn how to reduce your mobile data usage and save money on internet in Ethiopia.",
    content: `
## Introduction

Internet costs in Ethiopia can add up quickly. Here are 15 proven tips to save your mobile data.

## Tips

### 1. Use Data Saver Mode
Enable data saver in your phone settings and browser.

### 2. Download Content on Wi-Fi
Download videos, music, and apps when connected to Wi-Fi.

### 3. Disable Auto-Updates
Turn off automatic app updates and set them to Wi-Fi only.

### 4. Use Lite Versions of Apps
Facebook Lite, Twitter Lite, and YouTube Go use less data.

### 5. Compress Images
Use apps that compress images before sending.

## More Tips
6. Monitor your data usage regularly
7. Close background apps
8. Use offline maps
9. Disable auto-play videos
10. Use ad blockers
11. Clear app cache regularly
12. Restrict background data
13. Use Wi-Fi whenever available
14. Choose the right data plan
15. Consider Ethio Telecom's special packages
    `,
    category: "internet-tips",
    featuredImage: imgDataSaving,
    author: "A Plus Hustler",
    date: "2026-02-20",
    readTime: "6 min read",
    tags: ["data saving", "internet", "ethiopia", "tips"],
  },
  {
    id: "4",
    title: "Cryptocurrency for Beginners: A Complete Guide",
    slug: "cryptocurrency-beginners-guide",
    excerpt: "Everything you need to know about cryptocurrency as a beginner. Bitcoin, Ethereum, and how to get started safely.",
    content: `
## What is Cryptocurrency?

Cryptocurrency is digital money that uses encryption for security. Unlike traditional currencies, it operates on decentralized networks.

## Popular Cryptocurrencies

### Bitcoin (BTC)
The first and most valuable cryptocurrency.

### Ethereum (ETH)
Known for smart contracts and decentralized applications.

### Stablecoins (USDT, USDC)
Cryptocurrencies pegged to the US dollar.

## How to Get Started

1. **Learn the basics** — understand blockchain technology
2. **Choose a wallet** — Coinbase, Trust Wallet, or MetaMask
3. **Start small** — invest only what you can afford to lose
4. **Use P2P platforms** — Binance P2P works in many African countries

## Risks and Warnings

> **Important:** Cryptocurrency is volatile. Never invest money you cannot afford to lose.

- Scams are common — verify everything
- Regulatory landscape varies by country
- Keep your private keys safe
- Use two-factor authentication

## Tips for Ethiopian Users
- Use VPN if needed for certain platforms
- Join local crypto communities for support
- Start with stablecoins to reduce risk
- Learn about P2P trading
    `,
    category: "crypto-guides",
    featuredImage: imgCrypto,
    author: "A Plus Hustler",
    date: "2026-02-15",
    readTime: "12 min read",
    tags: ["cryptocurrency", "bitcoin", "beginner guide"],
    featured: true,
  },
  {
    id: "5",
    title: "Top 10 Online Jobs for Students in Ethiopia",
    slug: "online-jobs-students-ethiopia",
    excerpt: "Discover the best online jobs perfect for Ethiopian students who want to earn while studying.",
    content: `
## Introduction

As a student in Ethiopia, you can earn money online without affecting your studies. Here are the top 10 opportunities.

## The Jobs

### 1. Online Tutoring
Teach subjects you're good at through platforms like Chegg or Tutor.com.

### 2. Content Writing
Write articles, blog posts, or social media content.

### 3. Data Entry
Simple typing jobs that require minimal skills.

### 4. Social Media Management
Help businesses manage their social media accounts.

### 5. Translation Services
Translate between Amharic and English.

### 6. Virtual Assistant
Handle administrative tasks remotely.

### 7. Graphic Design
Create logos, posters, and social media graphics.

### 8. Transcription
Convert audio to text.

### 9. Survey Taking
Earn small amounts by completing online surveys.

### 10. Video Editing
Edit videos for YouTubers and businesses.

## Tips for Student Workers
- Set a consistent schedule
- Don't let work affect your grades
- Start with one job and expand gradually
- Build a portfolio of your work
    `,
    category: "online-jobs",
    featuredImage: imgStudentJobs,
    author: "A Plus Hustler",
    date: "2026-02-10",
    readTime: "7 min read",
    tags: ["students", "online jobs", "ethiopia"],
  },
  {
    id: "6",
    title: "How to Use Binance P2P in Ethiopia",
    slug: "binance-p2p-ethiopia",
    excerpt: "Step-by-step guide to buying and selling crypto using Binance P2P in Ethiopia.",
    content: `
## What is Binance P2P?

Binance P2P (Peer-to-Peer) allows you to buy and sell cryptocurrency directly with other users using local payment methods.

## Getting Started

1. Download the Binance app
2. Create and verify your account
3. Navigate to the P2P section
4. Choose your preferred currency and payment method

## Safety Tips
- Only trade with verified users
- Use the escrow service
- Never share personal banking details outside the platform
- Start with small amounts

## Available Payment Methods
- Bank Transfer (CBE, Dashen, etc.)
- Telebirr
- Other mobile payment methods

## Conclusion
Binance P2P is one of the safest ways to trade crypto in Ethiopia when used properly.
    `,
    category: "crypto-guides",
    featuredImage: imgBinanceP2p,
    author: "A Plus Hustler",
    date: "2026-02-05",
    readTime: "9 min read",
    tags: ["binance", "p2p", "crypto", "ethiopia"],
  },
  {
    id: "7",
    title: "Data Entry Jobs in Ethiopia: A Complete Guide",
    slug: "data-entry-jobs-ethiopia",
    excerpt: "Learn how to find and secure legitimate data entry jobs online from Ethiopia with minimal experience required.",
    content: `
## What is Data Entry?

Data entry is one of the most accessible online jobs. It typically involves inputting data into computer systems, databases, or spreadsheets safely and securely.

## Best Platforms to Find Data Entry Work

### 1. ClickWorker
Clickworker pays you to complete micro-tasks, including data categorization and text creation. It's very friendly for beginners in Ethiopia.

### 2. Upwork & Fiverr
Both platforms have dedicated categories for data entry freelancers. You can offer services like typing, copy-pasting, or web research.

## Skills You Need
- Basic computer knowledge and internet access.
- Fast and accurate typing skills.
- Familiarity with Microsoft Excel or Google Sheets.

## Beware of Scams
**Never pay a registration fee.** Legitimate companies will never ask you to pay before giving you a job. Always check platform reviews before accepting any long-term projects.
    `,
    category: "online-jobs",
    featuredImage: imgFreelancing,
    author: "A Plus Hustler",
    date: "2026-03-05",
    readTime: "5 min read",
    tags: ["data entry", "online jobs", "ethiopia"],
  },
  {
    id: "8",
    title: "Transcription Jobs: Earn by Typing in 2026",
    slug: "transcription-jobs-typing-2026",
    excerpt: "Convert audio files to text. A detailed guide on transcription jobs for beginners aiming to make money online.",
    content: `
## What is Transcription?

Transcription involves listening to audio files—such as meetings, lectures, or videos—and typing out what you hear. It's a great work-from-home job for people with good listening and typing skills.

## Where to Find Transcription Work

### 1. Rev
Rev is a popular platform that pays freelancers to transcribe audio. You must pass a grammar and transcription test to get accepted.

### 2. TranscribeMe
TranscribeMe pays higher rates usually, but their tests can be slightly more challenging. They pay directly via PayPal.

### 3. GoTranscription
A very accessible platform for beginners globally, including those in Ethiopia.

## Tips for Success
- **Use Good Headphones:** Clear audio is crucial to accurately text down words.
- **Learn Keyboard Shortcuts:** Using shortcuts to pause and rewind audio will save you immense time.
- **Improve Typing Speed:** Practice making your typing as quick and accurate as possible.
    `,
    category: "online-jobs",
    featuredImage: imgStudentJobs,
    author: "A Plus Hustler",
    date: "2026-03-08",
    readTime: "6 min read",
    tags: ["transcription", "typing", "online jobs"],
  },
  {
    id: "9",
    title: "Virtual Assistant Jobs: The Ultimate Remote Hustle",
    slug: "virtual-assistant-remote-hustle",
    excerpt: "What does a virtual assistant do? How you can start offering VA services to businesses worldwide.",
    content: `
## Role of a Virtual Assistant (VA)

A virtual assistant is an independent contractor who provides administrative services to clients while operating outside of the client's office. This job is becoming increasingly popular in Ethiopia.

## Common Duties
- Email management and responding to queries.
- Scheduling appointments and calendar management.
- Data entry and book keeping.
- Basic social media management.

## How to Get Started

To become a VA, you should:
1. Identify your skills (e.g., organization, communication, editing).
2. Set up a profile on Upwork, Freelancer, or LinkedIn.
3. Start applying for entry-level VA positions.

## Recommended Tools
- **Communication:** Slack, Zoom, Microsoft Teams.
- **Organization:** Trello, Asana, Notion.
- **File Sharing:** Google Workspace, Dropbox.

Being a VA requires strong internet connectivity and punctuality, but it can be one of the highest-paying online jobs once you establish a reliable client base.
    `,
    category: "online-jobs",
    featuredImage: imgDataSaving,
    author: "A Plus Hustler",
    date: "2026-03-10",
    readTime: "8 min read",
    tags: ["virtual assistant", "remote work", "online jobs"],
  },
];

export const earningApps: EarningApp[] = [
  // ── A+ Hustler Recommended Apps ──
  {
    id: "a1",
    name: "Gmail Farmer",
    description: "Earn money online in Ethiopia effortlessly by linking a single Gmail. Users generate up to $20 monthly in reliable passive income. Start making money from home!",
    rating: 4.2,
    earnings: "25-30 ብር/day",
    icon: "📧",
    link: "https://t.me/GmailFarmerBot?start=7998082895",
    category: "Telegram Bot",
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["ETB", "Binance", "Tele Birr"],
    thumbnailText: "GMAIL PASSIVE MINING",
  },
  {
    id: "a2",
    name: "Buzzer App",
    description: "A sports-centric social platform that pays you to watch and share videos. Join the community and earn rewards for your engagement with world-class sports content.",
    rating: 4.4,
    earnings: "$0.10-0.15/invite",
    icon: "🎵",
    link: "https://app.buzzerfan.com/referral-invite/rs1fa1a539b1944f67b4960f575e3face4",
    category: "Social Media",
    thumbnail: "https://images.unsplash.com/photo-1531415074941-43521279f1c3?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["USDT", "Bybit", "Binance"],
    thumbnailText: "WATCH. STREAM. EARN.",
  },
  {
    id: "a3",
    name: "Me Pass (MEC)",
    description: "Collect MEC tokens valued at $6 each. Features a built-in P2P marketplace and rewards for daily activity. Requires ID verification for full trading access.",
    rating: 4.3,
    earnings: "0.1 MEC/invite",
    icon: "🪪",
    link: "https://i.mec.me/en-US?c=x4ccdp3m",
    category: "Crypto Rewards",
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["MEC Token", "USDT", "P2P"],
    thumbnailText: "WEB3 IDENTITY WALLET",
  },
  {
    id: "a4",
    name: "Honeygain",
    description: "Generate passive income in Ethiopia by sharing unused internet. Get a 3,000 credit sign-up bonus and cash out at $20. The best app to earn crypto or USD effortlessly from home.",
    rating: 4.0,
    earnings: "$0.5-2/day",
    icon: "🍯",
    link: "https://join.honeygain.com/FITSU21037",
    category: "Passive",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["Binance", "USDT", "OKX"],
    thumbnailText: "IDLE INTERNET REWARDS",
  },
  {
    id: "a5",
    name: "Telega.io",
    description: "Monetize your Telegram channel and earn money online. Connect with advertisers and make $5+ per sponsored post. The easiest way for Ethiopian creators to earn USD online.",
    rating: 4.1,
    earnings: "$5+/ad",
    icon: "📢",
    link: "https://telega.io/c/AplusHustler",
    category: "Ads",
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["USDT", "Binance", "Bybit"],
    thumbnailText: "MARKET YOUR CHANNEL",
  },
  {
    id: "a6",
    name: "M Paisa",
    description: "Play games to earn real money online from your phone. Receive instant payouts in mobile airtime or USDT to your Binance. A fun, legitimate way to make extra income in Ethiopia.",
    rating: 3.9,
    earnings: "Mobile credit / USDT",
    icon: "🎮",
    link: "https://mpaisa.b4a.app/?uid=y5W9FCq0sN",
    category: "Gaming",
    thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["Tele Birr", "USDT", "Binance"],
    thumbnailText: "INSTANT MOBILE PAYOUT",
  },
  {
    id: "a7",
    name: "Jolly Cash",
    description: "A professional offerwall app. Watch videos, take quizzes, and level up games for rewards. Use code 1547719 for a 6,000 point signup bonus.",
    rating: 4.2,
    earnings: "$5 Min Payout",
    icon: "🛍️",
    link: "https://jollycash.co?inviteCode=1547719&channelCode=h3UFVM",
    category: "Offerwalls",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["USDT", "Binance", "PayPal"],
    thumbnailText: "PLAY. WIN. CASH OUT.",
  },
  {
    id: "a8",
    name: "Taka",
    description: "Win daily rewards with this easy earning app. Unlock prize spins by registering and earn bonus spins for referring friends. A simple online job alternative for making extra money.",
    rating: 4.2,
    earnings: "Spin rewards daily",
    icon: "🌀",
    link: "https://os8.me/Q8RWHi",
    category: "Social",
    gradientClass: "from-teal-500 to-cyan-700",
    paymentMethods: ["Tele Birr", "ETB", "Binance"],
  },
  {
    id: "a9",
    name: "BAAT",
    description: "Earn USD daily with this top gig economy app. Complete tasks, host live streams, and build passive income. The best online earning platform for freelancers and students in Ethiopia.",
    rating: 4.3,
    earnings: "Paid in USD",
    icon: "💸",
    link: "https://os8.me/Fbtnna",
    category: "Multi-task",
    gradientClass: "from-orange-500 to-red-700",
    paymentMethods: ["Binance", "USDT", "Bybit"],
  },
  {
    id: "a10",
    name: "Hifami",
    description: "Fast-payout platform with a very low $0.10 minimum withdrawal. Includes a signup bonus and high referral commissions. Perfect for consistent weekly income.",
    rating: 4.3,
    earnings: "$15+/week",
    icon: "💰",
    link: "https://s.hifamiapp.com/1/QZcAmAUEj",
    category: "Fast Payout",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["USDT", "Binance", "E-Wallets"],
    thumbnailText: "SOCIAL IDLE PROTOCOL",
  },
  {
    id: "a11",
    name: "JumpTask / Honeygain",
    description: "Combined passive income and micro-tasking. Earn by sharing bandwidth or completing search and video tasks. Low $0.50 minimum withdrawal via JumpTask mode.",
    rating: 4.1,
    earnings: "$0.5-5/day",
    icon: "🧩",
    link: "https://join.honeygain.com/FITSU21037",
    category: "Micro-Tasks",
    thumbnail: "https://images.unsplash.com/photo-1512428559083-a400a40d4491?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["Google Play", "PayPal"],
    thumbnailText: "GOOGLE PLAY CREDITS",
  },
  // ── Other Popular Apps ──
  {
    id: "6",
    name: "Taka",
    description: "Win daily prizes and rewards through interactive gaming and spins. A fun way to boost your daily income in Ethiopia.",
    rating: 4.2,
    earnings: "Spin & Earn",
    icon: "🌀",
    link: "https://os8.me/Q8RWHi",
    category: "Social",
    thumbnail: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["Tele Birr", "ETB", "Binance"],
    thumbnailText: "DAILY FORTUNE SPIN",
  },
  {
    id: "7",
    name: "BAAT",
    description: "The multi-task platform for the gig economy. Join live streams, complete tasks, and build your digital income stream.",
    rating: 4.3,
    earnings: "Daily Tasks",
    icon: "💸",
    link: "https://os8.me/Fbtnna",
    category: "Multi-task",
    thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["Binance", "USDT", "Bybit"],
    thumbnailText: "THE GIG REVOLUTION",
  },
  {
    id: "1",
    name: "Swagbucks",
    description: "Earn by taking surveys, watching videos, and shopping online.",
    rating: 4.2,
    earnings: "$1-5/day",
    icon: "💰",
    link: "https://www.swagbucks.com/",
    category: "Surveys",
    gradientClass: "from-yellow-400 to-orange-500",
    thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["PayPal", "Gift Cards"],
    thumbnailText: "TOP RATED SURVEYS",
  },
  {
    id: "2",
    name: "Premise",
    description: "Complete local tasks and surveys for USD payments.",
    rating: 4.3,
    earnings: "$2-8/day",
    icon: "📍",
    link: "https://www.premise.com/",
    category: "Tasks",
    gradientClass: "from-blue-500 to-indigo-700",
    thumbnail: "https://images.unsplash.com/photo-1449156001935-d287347527bb?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["PayPal", "Coinbase", "USDT"],
    thumbnailText: "SMART CITY TASKS",
  },
  {
    id: "3",
    name: "Toloka",
    description: "Complete AI training tasks and earn money.",
    rating: 3.9,
    earnings: "$1-4/day",
    icon: "🤖",
    link: "https://toloka.ai/",
    category: "Tasks",
    gradientClass: "from-purple-500 to-violet-700",
    thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["PayPal", "Payoneer", "Papara"],
    thumbnailText: "TRAIN THE FUTURE AI",
  },
  {
    id: "4",
    name: "Fiverr",
    description: "Sell your skills and services starting from $5.",
    rating: 4.5,
    earnings: "$5-100+/day",
    icon: "🎨",
    link: "https://www.fiverr.com/",
    category: "Freelancing",
    gradientClass: "from-green-400 to-green-700",
    thumbnail: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["Payoneer", "PayPal", "Bank Transfer"],
    thumbnailText: "GLOBAL FREELANCE HUB",
  },
  {
    id: "5",
    name: "Google Opinion Rewards",
    description: "Answer quick surveys for Google Play credits.",
    rating: 4.1,
    earnings: "$0.1-1/survey",
    icon: "📊",
    link: "https://surveys.google.com/google-opinion-rewards/",
    category: "Surveys",
    gradientClass: "from-blue-400 to-sky-600",
    thumbnail: "https://images.unsplash.com/photo-1551280857-2b9bbe52cfcd?auto=format&fit=crop&q=80&w=800",
    paymentMethods: ["Google Play", "PayPal"],
    thumbnailText: "PREMIUM GOOGLE PAY",
  },
];
