# **App Name**: SmartSave Energy

## Core Features:

- Real-time Energy Dashboard: Display real-time or simulated energy consumption for each appliance and calculate total cost.
- Personalized Insights & Recommendations: Provide AI-powered insights on high energy consumption and recommend energy-saving actions.
- Savings Calculator: Allow users to input appliance details and calculate potential savings from upgrades using AI as a tool.
- User Profile & History: Display user details, past usage trends, and an energy rank based on savings achieved. Store all user and meter data.
- Data Simulation: Simulate 'Add New Smart Meter' functionality for demo purposes, populating Firestore with random usage data.
- Alerts: Alerts on screen or via push notification, if any usage is going unusually high. Use Firestore to store the alerts data.
- Firestore Integration: Use Firestore to store user data, appliance details, and energy consumption history. Integrate with Firebase Auth for user authentication.

## Style Guidelines:

- Primary color: Neon yellow (#D4FF00) to represent energy and technology.
- Background color: Dark gray (#282828) to provide a modern and sophisticated feel, almost black but visually softer.
- Accent color: Forest green (#1B5E20) to emphasize sustainability and eco-friendliness.
- Body and headline font: 'Inter', a sans-serif, provides a modern and clean look suitable for both headlines and body text.
- Use custom icons for appliances (AC, fridge, washing machine, etc.) that follow the neon yellow and green color scheme. Also use animated power meter at the top of the main screen.
- Design a three-screen bottom navigation: Dashboard (home icon), Insights (analytics icon), Profile (user icon).
- Implement subtle animations, such as the ₹ Savings Score progress bar filling up, or tooltips appearing on appliance tap, enhancing the user experience.