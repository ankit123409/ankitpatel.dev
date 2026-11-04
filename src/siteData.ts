export const profile = {
  name: 'Ankit Patel',
  role: 'React Native and React.js Developer',
  headline: 'I build reliable digital products that help businesses move faster and users stay engaged.',
  email: 'abpatel147@gmail.com',
  phone: '9099359409',
  location: 'Valsad, Gujarat, India',
  linkedin: 'https://www.linkedin.com/in/ankit-patel-005668176/',
  github: 'https://github.com/ankit123409',
  resume: 'https://drive.google.com/uc?export=download&id=16Emo-Xzgat55HH4D_gb_o3lFh003B8Na',
  website: 'https://www.ankitdeveloper.in/',
}

export const skills = [
  {
    title: 'Mobile development',
    icon: 'smartphone',
    items: ['React Native', 'Android', 'iOS', 'React Native Config'],
  },
  {
    title: 'Frontend development',
    icon: 'globe',
    items: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'State management',
    icon: 'layers',
    items: ['Redux', 'Redux Toolkit'],
  },
  {
    title: 'Backend development',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Database and cloud',
    icon: 'database',
    items: ['MongoDB', 'Firebase', 'Firebase Cloud Messaging'],
  },
  {
    title: 'Integrations',
    icon: 'spark',
    items: ['Google Maps', 'Socket.IO', 'Stripe', 'Razorpay'],
  },
  {
    title: 'Tools',
    icon: 'tools',
    items: ['Git', 'GitHub', 'Postman', 'Android Studio', 'Xcode'],
  },
]

export const experiences = [
  {
    period: 'Professional experience',
    role: 'React Native Developer',
    company: 'Peerbits Solution Pvt. Ltd.',
    detail:
      'Built and maintained production mobile products, integrated APIs, designed reusable UI patterns, and helped ship user experiences for logistics, workforce, and event platforms.',
  },
  {
    period: 'Cross-functional delivery',
    role: 'Product-focused engineer',
    company: 'Mobile and web solutions',
    detail:
      'Worked across ride-hailing, warehouse operations, project management, event booking, and commerce projects, balancing user needs, technical constraints, and clear business outcomes.',
  },
]

export const processSteps = [
  {
    title: 'Discovery and planning',
    description: 'Understand requirements, user needs, business goals, and technical constraints before choosing an approach.',
  },
  {
    title: 'UI/UX and architecture',
    description: 'Plan the application structure, data flows, and user experience for mobile and web.',
  },
  {
    title: 'Development',
    description: 'Build maintainable applications with clear state handling and dependable integrations.',
  },
  {
    title: 'Testing and optimization',
    description: 'Test functionality and usability, handle edge cases, and optimize the experience.',
  },
  {
    title: 'Deployment and support',
    description: 'Prepare the product for release and help address issues and improvements after launch.',
  },
]

export const reasonsToWorkTogether = [
  {
    title: 'Real-world product experience',
    description: 'Experience across mobile products, operational workflows, commerce, and event experiences.',
  },
  {
    title: 'Maintainable engineering',
    description: 'A focus on clear, reusable code and practical architecture that can evolve with a product.',
  },
  {
    title: 'End-to-end integration work',
    description: 'Mobile and web interfaces connected to APIs, maps, real-time services, and payment providers.',
  },
  {
    title: 'User-focused delivery',
    description: 'Responsive interfaces, performance-minded implementation, and clear collaboration throughout delivery.',
  },
]

export const projects = [
  {
    slug: 'yellowsoft-taxi-service',
    name: 'YellowSoft Taxi Service',
    category: 'Mobile · Logistics',
    year: 'Ride-hailing platform',
    tagline: 'Live ride requests, driver routing, and white-label app architecture.',
    summary:
      'A white-label transportation platform built for riders and drivers with real-time location updates, flexible branding, and a consistent booking flow across user groups.',
    problem:
      'The product needed to support a growing mobility business with clear rider-driver coordination, reliable map integrations, and a structure that could be reused under different brand identities.',
    role:
      'Worked on feature development, API integration, UI flows, and production-level reliability improvements for the mobile experience.',
    stack: ['React Native', 'Google Maps API', 'Socket.IO', 'Stripe', 'Razorpay'],
    responsibilities: [
      'Built rider and driver mobile flows for booking and trip management.',
      'Integrated Google Maps and live GPS updates for ride and driver journeys.',
      'Collaborated on the white-label architecture to support multiple branding variations.',
      'Supported Android product flavors and iOS schemes for app variants.',
      'Improved reliability for location updates and user-facing booking states.',
    ],
    features: [
      'Live tracking for rides and driver movement',
      'White-label app structure for multiple brand variants',
      'Real-time updates for trip state changes',
      'Background location handling and user-friendly status flows',
      'Google Maps and Socket.IO integrations',
      'Stripe and Razorpay payment workflows',
      'Android product flavors and iOS schemes',
    ],
    challenges: [
      'Handling map updates reliably on mobile devices while preserving a smooth user experience.',
      'Keeping the app flexible enough for brand customization without creating product drift.',
    ],
    outcome:
      'The platform was delivered as a scalable mobility product foundation that prioritized usability and operational clarity for both driver and passenger journeys.',
  },
  {
    slug: 'warehouse-management-system',
    name: 'Warehouse Management System',
    category: 'Mobile · Inventory',
    year: 'Enterprise workflow',
    tagline: 'RFID and barcode scanning in a real-world operational workflow.',
    summary:
      'A warehouse mobility solution built around receiving, put-away, picking, packing, and shipping workflows supported by scanning and offline-first behavior.',
    problem:
      'Warehouse teams needed a practical mobile system for fast scan-driven workflows, accurate inventory handling, and resilient operation even when connectivity was inconsistent.',
    role:
      'Contributed to the app experience, workflow logic, and device-level integrations for scanning and synchronization.',
    stack: ['React Native', 'Chainway C72 SDK', 'RFID', 'Barcode scanning', 'Offline data sync'],
    responsibilities: [
      'Helped structure inventory operation flows from intake to outbound shipment.',
      'Integrated scanning workflows with device SDKs and operational processes.',
      'Worked with the Chainway C72 scanner SDK for RFID and barcode workflows.',
      'Designed for offline continuity with background synchronization when the device reconnects.',
      'Supported a consistent user experience in warehouse conditions.',
    ],
    features: [
      'RFID and barcode scanning for inventory movement',
      'Chainway C72 device support for scan-driven workflows',
      'Offline-first handling for warehouse continuity',
      'Workflow support for receiving, put-away, and shipping',
      'Real-time sync for updated stock and task completion',
      'Heavy-use device compatibility considerations',
    ],
    challenges: [
      'Balancing scan precision with a fast operational workflow in environments where interruptions are common.',
      'Supporting offline tasks without losing data or user trust when synchronization resumes.',
    ],
    outcome:
      'The workflow improved operational visibility and gave warehouse teams a structured mobile process for repetitive, scan-heavy inventory work.',
  },
  {
    slug: 'project-management-system',
    name: 'Project Management System',
    category: 'Mobile · Productivity',
    year: 'Workforce platform',
    tagline: 'Attendance, tasks, approvals, and project coordination in one workspace.',
    summary:
      'A role-based workforce application designed for employee management, attendance records, leave requests, sprint visibility, and task updates across teams.',
    problem:
      'Teams needed a single operational workspace to manage attendance, work statuses, task visibility, and approval flows without jumping across multiple tools.',
    role:
      'Contributed to the product experience, role-aware workflows, attendance and task modules, and a consistent screen architecture.',
    stack: ['React Native', 'Firebase', 'Redux Toolkit', 'Role-based access', 'Mobile dashboards'],
    responsibilities: [
      'Supported employee and project-related modules for daily workflow management.',
      'Helped create role-based access and task visibility across departments.',
      'Worked with attendance, leave, WFH status, and sprint-related features.',
      'Focused on making the app usable for everyday operational needs.',
    ],
    features: [
      'Employee and task management flows',
      'Attendance and leave tracking',
      'Sprint and project tracking',
      'Role-based permissions and access controls',
      'Mobile-focused dashboarding for operations teams',
    ],
    challenges: [
      'Designing a simple interface for a lot of operational decisions without overwhelming users.',
      'Making permission boundaries and task visibility logic clear and dependable.',
    ],
    outcome:
      'The solution gave teams a practical workspace for managing daily work, project updates, and internal approvals from a single mobile app.',
  },
  {
    slug: 'table-visit-inc',
    name: 'Table Visit Inc.',
    category: 'Mobile · Events',
    year: 'Booking and RSVP app',
    tagline: 'Event reservations, live updates, and in-app payments for social experiences.',
    summary:
      'A mobile event booking experience for club and table reservations with fast booking flows, instant status updates, and integrated payments.',
    problem:
      'Event organizers needed a frictionless reservation experience that could confirm guest access quickly while still communicating live table availability and updates.',
    role:
      'Worked on user flows, event booking experiences, and real-time state updates across the app.',
    stack: ['React Native', 'Socket.IO', 'Stripe', 'Apple Pay', 'Real-time state updates'],
    responsibilities: [
      'Built user flows for booking and reservation confirmation.',
      'Integrated payment processing and in-app experience checkpoints.',
      'Helped ensure event state changes were reflected in real time for users.',
    ],
    features: [
      'Table booking and RSVP flows',
      'Instant reservation updates and live booking state',
      'Integrated payment handling',
      'Responsive event experience for guests',
    ],
    challenges: [
      'Keeping the experience fast and clear while managing real-time booking updates under high demand.',
      'Balancing event-specific design with a smooth transaction journey.',
    ],
    outcome:
      'The app delivered a streamlined event booking experience that combined reservation management with payment and live status feedback.',
  },
  {
    slug: 'kunj-skin',
    name: 'Kunj Skin',
    category: 'Web · Commerce',
    year: 'E-commerce website',
    tagline: 'Product discovery, order flow, and essential commerce features for a skincare brand.',
    summary:
      'A product-focused commerce website for skincare with practical online shopping flows, cart logic, order processing, and payment integration.',
    problem:
      'The brand needed a reliable storefront with a clear path from product discovery to checkout while keeping the experience approachable and conversion-focused.',
    role:
      'Contributed to the web experience and product-focused user journeys.',
    stack: ['React.js', 'Node.js APIs', 'Razorpay', 'E-commerce flows', 'Responsive UI'],
    responsibilities: [
      'Supported responsive storefront development and product flow design.',
      'Worked with payment and ordering integration patterns.',
      'Helped create a polished shopping experience with practical commerce usability.',
    ],
    features: [
      'Product discovery and detail flows',
      'Cart and order handling',
      'Coupons, pricing, and payments',
      'Responsive storefront and conversion-oriented UX',
    ],
    challenges: [
      'Building a thoughtfully simple storefront while still supporting all necessary checkout and order logic.',
    ],
    outcome:
      'The website provided a clean commerce experience tailored to the brand and the practical needs of its customers.',
  },
]

export const blogArticles = [
  {
    slug: 'react-native-performance-optimization',
    title: 'React Native Performance Optimization',
    excerpt: 'A practical guide to profiling UI work, reducing unnecessary renders, and improving app smoothness with FlatList, Hermes, and memoization.',
    readTime: '7 min read',
    publishedAt: '2026-10-01',
    status: 'published',
    categories: ['React Native', 'Performance'],
    sections: [
      {
        heading: 'Why smooth performance matters',
        paragraphs: [
          'A mobile app can feel technically impressive and still frustrate users if scrolling is choppy, list rendering is slow, or state updates trigger unnecessary re-renders.',
          'The goal is to optimize work where users actually feel it: hero screens, lists, image-heavy screens, and interaction-heavy flows. Performance work is most valuable when it removes friction without making the codebase harder to maintain.',
        ],
      },
      {
        heading: 'FlatList, memoization, and real data boundaries',
        paragraphs: [
          'For long lists, FlatList remains one of the most practical tools. It renders only the items that are visible and keeps memory use much lower than a naive map-based render. The important part is giving it the right data, proper key extraction, and stable item layouts.',
          'Memoization matters when the same component is rendered repeatedly with unchanged props. Use React.memo for pure UI blocks, and consider memoizing expensive derived values when a screen re-renders frequently.',
        ],
      },
      {
        heading: 'Hermes and release builds',
        paragraphs: [
          'Hermes is especially useful in Android release builds because it reduces startup time and improves overall app responsiveness in many production scenarios. It is one of the most practical wins when shipping a larger React Native app.',
          'Along with Hermes, verify that production builds and debug mode are not being treated as interchangeable. The true user experience is measured in release builds, not just a hot reload session.',
        ],
      },
      {
        heading: 'A practical checklist',
        paragraphs: [
          'Profile the screen before making changes, optimize the heavy path first, and re-check after each adjustment. Use stable props, avoid unnecessary object creation inside render, and keep list item components lean and predictable.',
          'Good performance work is rarely glamorous. It is usually a series of precise changes that keep the interface crisp and responsive without overengineering the application.',
        ],
      },
    ],
  },
  {
    slug: 'stripe-integration-react-native',
    title: 'Stripe Integration in React Native',
    excerpt: 'A grounded workflow for collecting payments, handling errors, and keeping the user experience secure and predictable.',
    readTime: '8 min read',
    publishedAt: '2026-10-05',
    status: 'published',
    categories: ['React Native', 'Payments'],
    sections: [
      {
        heading: 'Start with the right architecture',
        paragraphs: [
          'Payment flows should be split across two layers: the client-side experience and the secure backend process. The app can collect card details or start a payment attempt, but the actual charge should be created on a trusted server path when possible.',
          'This reduces risk, keeps sensitive logic out of the client, and makes error handling easier to manage. It also improves long-term maintainability when the payment process changes.',
        ],
      },
      {
        heading: 'Error handling that users understand',
        paragraphs: [
          'Payment flow errors are often frustrating because they have a technical source but a user-facing impact. The best approach is to translate failures into plain-language feedback and give the user a clear next step.',
          'Examples include expired cards, network timeouts, or failed backend verification. Each message should be actionable, avoid jargon, and let the customer retry without confusion.',
        ],
      },
      {
        heading: 'Keeping the checkout experience trustworthy',
        paragraphs: [
          'It is important to keep the flow clear and predictable: confirm the order, show a concise loading state, handle network delays, and avoid adding too many extra decisions during checkout.',
          'The payment flow should feel reliable even when the network is inconsistent. Loading, success, and retry states should be clear enough to reduce uncertainty.',
        ],
      },
    ],
  },
  {
    slug: 'white-label-react-native-config',
    title: 'Building White-Label Apps with React Native Config',
    excerpt: 'How to structure app branding, environment settings, and mobile configuration so one codebase can support multiple product identities.',
    readTime: '6 min read',
    publishedAt: '2026-10-08',
    status: 'published',
    categories: ['React Native', 'Architecture'],
    sections: [
      {
        heading: 'Separate brand from core logic',
        paragraphs: [
          'White-label apps work best when the product logic is stable and the branding layer is intentionally isolated. Colors, copy, icons, identifiers, and launcher details should be grouped as configuration rather than spread across the app code.',
          'This allows the same app to evolve without forcing a full code rewrite for each client or brand variation.',
        ],
      },
      {
        heading: 'Use configuration as a product system',
        paragraphs: [
          'Environment and product configuration should be explicit, versioned, and easy to audit. Keep values in a well-defined place and avoid scattering them across component files or ad hoc conditionals.',
          'When configuration is consistent, product releases become easier to review, test, and maintain.',
        ],
      },
      {
        heading: 'Reduce risky client-specific changes',
        paragraphs: [
          'The most reliable teams keep the shared codebase lean and push brand-specific differences into a small, defined layer. That makes updates, bug fixes, and testing much easier over time.',
          'It also reduces the chance that one brand variation introduces instability in a shared route or component.',
        ],
      },
    ],
  },
  {
    slug: 'deploying-vite-vercel',
    title: 'Deploying React and Vite Applications to Vercel',
    excerpt: 'The essential Vercel configuration, routing considerations, and quality checks for a production-ready frontend deployment.',
    readTime: '5 min read',
    publishedAt: '2026-10-12',
    status: 'published',
    categories: ['React', 'Deployment'],
    sections: [
      {
        heading: 'Choose the right build setup',
        paragraphs: [
          'Vercel handles Vite projects cleanly, but the build settings should still be reviewed carefully. A production deployment should include a proper build command, output directory, and a clear understanding of how static assets are served.',
          'When the app uses client-side routing, see that the framework rewrites unknown paths back to the entry page so direct requests do not fail.',
        ],
      },
      {
        heading: 'Testing before launch',
        paragraphs: [
          'Before pushing to production, confirm the build succeeds, the root page renders, and internal route links work both from the homepage and when loaded directly. This catches a common class of frontend issues early.',
          'It is also useful to verify that the landing page and assets load correctly with the production build, not just during local development.',
        ],
      },
      {
        heading: 'Keep production details intentional',
        paragraphs: [
          'Metadata, canonical URLs, and sitemap entries should be consistent with the deployed domain. These details are easy to miss but have a strong effect on how search engines and social platforms interpret the website.',
          'It is a sign of a mature setup when deployments are not just building successfully, but also behave correctly when visited or shared externally.',
        ],
      },
    ],
  },
  {
    slug: 'connecting-node-mongodb-atlas',
    title: 'Connecting Node.js, Express, and MongoDB Atlas',
    excerpt: 'A straightforward approach to database connectivity, environment management, and API safety for server-side projects.',
    readTime: '7 min read',
    publishedAt: '2026-10-15',
    status: 'published',
    categories: ['Node.js', 'Backend'],
    sections: [
      {
        heading: 'Secure the connection',
        paragraphs: [
          'A production-ready database connection should never rely on hardcoded credentials. Store them in environment variables and keep the app environment-specific from the start.',
          'That helps avoid accidental exposure in local work and keeps deployment values clearly separated from development-only files.',
        ],
      },
      {
        heading: 'Create a clean API boundary',
        paragraphs: [
          'Express works best when the route layer stays thin and business logic is organized clearly. Keep validation, error responses, and database interaction responsibilities in predictable places.',
          'This makes the API easier to test and easier to extend as the product grows.',
        ],
      },
      {
        heading: 'Plan for operation and reliability',
        paragraphs: [
          'Even a simple API benefits from consistent validation, error logging, and clear status handling. A calm backend is much easier to improve than one that responds unpredictably under load or failure conditions.',
          'Treat the database connection as a production dependency worth auditing and tightening over time.',
        ],
      },
    ],
  },
  {
    slug: 'debugging-react-native-build-errors',
    title: 'Debugging Common React Native Android and iOS Build Errors',
    excerpt: 'A practical look at build failures, environment mismatches, and the most common issues that interrupt delivery.',
    readTime: '6 min read',
    publishedAt: '2026-10-20',
    status: 'draft',
    categories: ['React Native', 'Debugging'],
    sections: [],
  },
  {
    slug: 'rfid-barcode-integration-react-native',
    title: 'Integrating RFID and Barcode Scanners into React Native',
    excerpt: 'How to connect physical scanning devices with app workflows without creating brittle user experiences.',
    readTime: '8 min read',
    publishedAt: '2026-10-22',
    status: 'draft',
    categories: ['React Native', 'Hardware'],
    sections: [],
  },
]
