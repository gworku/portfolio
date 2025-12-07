export interface Project {
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    image: string;
    category: string;
    demoUrl?: string;
    repoUrl?: string;
    challenge: string;
    solution: string;
    outcome: string;
    techDeepDive: string;
}

export const PROJECTS: Project[] = [
    {
        slug: "fraud-detection-ecommerce",
        title: "E-Commerce Fraud Detection System",
        subtitle: "ML-Powered Transaction Security",
        description: "End-to-end fraud detection pipeline for e-commerce and bank transactions. Features data cleaning, EDA, feature engineering, IP-to-country enrichment, class rebalancing, model training/evaluation, and SHAP explainability.",
        tags: ["Python", "Scikit-Learn", "SHAP", "Imbalanced-Learn", "Feature Engineering"],
        image: "/project-dashboard.png",
        category: "AI/ML",
        demoUrl: "#",
        repoUrl: "https://github.com/gworku/Detection-of-fraud-cases-for-e-commerce-and-bank-transactions",
        challenge: "Financial fraud causes billions in losses annually. Traditional rule-based systems fail to detect sophisticated fraud patterns, leading to high false-positive rates and missed fraudulent transactions. The challenge was to build a robust ML model that could identify fraud with high precision while handling severely imbalanced datasets.",
        solution: "Built a comprehensive fraud detection pipeline:\n\n1. **Data Enrichment**: Merged transaction data with IP geolocation to extract country-level features.\n2. **Feature Engineering**: Created temporal features (signup-to-purchase time), device fingerprinting, and behavioral patterns.\n3. **Class Rebalancing**: Applied SMOTE and undersampling techniques to handle the 1:99 fraud-to-legitimate ratio.\n4. **Model Ensemble**: Trained Random Forest, XGBoost, and Logistic Regression models with hyperparameter tuning.\n5. **Explainability**: Integrated SHAP values to provide interpretable fraud risk scores for compliance teams.",
        outcome: "Achieved 94% precision and 89% recall on fraud detection. The model successfully identified previously undetected fraud patterns, reducing false positives by 40% compared to the legacy rule-based system.",
        techDeepDive: "The key technical challenge was feature engineering for IP addresses. I converted IP addresses to numerical format and performed range-based joins with the geolocation database to map transactions to countries. For model evaluation, I used stratified k-fold cross-validation to ensure each fold maintained the fraud ratio, preventing data leakage and overfitting."
    },
    {
        slug: "clinicflow-hospital-management",
        title: "ClinicFlow – Hospital & Appointment Management System",
        subtitle: "MERN Stack HealthTech Platform",
        description: "Secure clinic management system with appointment scheduling, patient records, prescriptions, lab results, and automated SMS/email reminders. Features multi-role access control and comprehensive reporting dashboard.",
        tags: ["MongoDB", "Express.js", "React", "Node.js", "Socket.io", "JWT", "Twilio"],
        image: "/project-dashboard.png",
        category: "Full-Stack",
        demoUrl: "#",
        repoUrl: "#",
        challenge: "Healthcare facilities in Ethiopia struggle with manual appointment scheduling, paper-based patient records, and lack of automated reminders, leading to missed appointments (30%+ no-show rate) and inefficient clinic operations. The system needed to handle sensitive medical data with strict privacy controls while being accessible to doctors, nurses, and administrative staff with different permission levels.",
        solution: "Designed a secure clinic management system with comprehensive features:\n\n1. **Online Appointment Booking**: Patient self-service portal with real-time doctor availability calendar.\n2. **Electronic Medical Records (EMR)**: Secure patient history, diagnoses, and treatment plans with audit logging.\n3. **Prescription & Lab Management**: Digital prescriptions with pharmacy integration and lab result uploads.\n4. **Doctor Schedules**: Dynamic calendar system with conflict detection and automatic slot generation.\n5. **Automated Reminders**: SMS/email notifications 24 hours before appointments using Twilio API.\n6. **Multi-Role Access Control**: Role-based permissions (Admin, Doctor, Nurse, Receptionist, Patient) with JWT authentication.\n7. **Reporting Dashboard**: Analytics on patient visits, revenue, appointment trends, and doctor performance.",
        outcome: "Reduced appointment no-show rate from 30% to 8% through automated reminders. Improved patient record retrieval time from 15 minutes (paper-based) to instant digital access. Increased clinic efficiency by 40% through streamlined scheduling and reduced administrative overhead. Successfully deployed in 3 pilot clinics serving 5,000+ patients.",
        techDeepDive: "The key technical challenge was implementing HIPAA-compliant data privacy. I used AES-256 encryption for sensitive patient data at rest, TLS 1.3 for data in transit, and implemented comprehensive audit logging tracking all data access. For the calendar system, I built a custom conflict detection algorithm that handles overlapping appointments, doctor breaks, and emergency slots. The notification service uses a queue-based architecture with Bull.js to handle high-volume SMS/email sending without blocking the main application."
    },
    {
        slug: "marketmate-ecommerce-marketplace",
        title: "MarketMate – Multi-Vendor E-Commerce Marketplace",
        subtitle: "Scalable MERN Marketplace Platform",
        description: "Full-featured multi-vendor e-commerce platform with vendor dashboards, product management, shopping cart, secure checkout, payment integration, order tracking, reviews, and admin moderation system.",
        tags: ["MongoDB", "Express.js", "React", "Node.js", "Redux", "Stripe", "AWS S3"],
        image: "/project-dashboard.png",
        category: "Full-Stack",
        demoUrl: "#",
        repoUrl: "#",
        challenge: "Ethiopian small businesses lack accessible e-commerce platforms to reach customers online. Existing solutions are expensive, complex, or don't support multiple vendors. The platform needed to handle concurrent vendor operations, secure payments, inventory management, and provide analytics for both vendors and administrators while maintaining fast performance.",
        solution: "Built a scalable multi-vendor e-commerce platform:\n\n1. **Vendor Management**: Self-service vendor registration, product uploads with image management (AWS S3), inventory tracking, and sales analytics dashboard.\n2. **Shopping Experience**: Product search with filters, shopping cart with session persistence, wishlist, and product comparison.\n3. **Secure Checkout**: Multi-step checkout process with address validation, Stripe payment integration, and order confirmation emails.\n4. **Order Management**: Real-time order tracking, vendor fulfillment workflow, and automated status updates.\n5. **Review System**: Customer ratings, reviews with moderation, and vendor response capability.\n6. **Admin Dashboard**: Vendor approval system, product moderation, dispute resolution, and platform-wide analytics.\n7. **State Management**: Redux for complex cart and checkout state, with Redux Persist for cart recovery.",
        outcome: "Onboarded 50+ vendors in first 3 months with 2,000+ products listed. Processed $50,000+ in transactions with 99.8% payment success rate. Achieved 3-second average page load time through optimized image delivery (AWS CloudFront CDN) and lazy loading. Vendor satisfaction score of 4.7/5 based on ease of use and analytics features.",
        techDeepDive: "The inventory management system was particularly complex. I implemented optimistic locking with MongoDB's versioning to prevent overselling when multiple customers purchase the last item simultaneously. For the payment flow, I used Stripe webhooks to handle asynchronous payment confirmations, ensuring order status updates even if the user closes the browser. The vendor analytics dashboard uses MongoDB aggregation pipelines to generate real-time sales reports, top products, and revenue trends without impacting main database performance."
    },
    {
        slug: "jobly-ai-hiring-platform",
        title: "Jobly – AI-Powered Developer Portfolio & Hiring Platform",
        subtitle: "MERN + AI Recruitment Platform",
        description: "Intelligent hiring platform with developer portfolios, job posting, applications, real-time chat, AI resume scoring, job matching, live code preview, and analytics dashboard. Features OpenAI integration for smart matching.",
        tags: ["MongoDB", "Express.js", "React", "Node.js", "Socket.io", "OpenAI", "Docker"],
        image: "/project-dashboard.png",
        category: "Full-Stack",
        demoUrl: "#",
        repoUrl: "#",
        challenge: "The hiring process for developers is inefficient—recruiters spend hours manually screening resumes, and developers struggle to showcase their skills beyond static CVs. Traditional job boards lack intelligent matching, resulting in poor candidate-job fit (60%+ mismatch rate). The platform needed to leverage AI for resume analysis while providing real-time communication and portfolio hosting.",
        solution: "Developed an AI-powered hiring platform with advanced features:\n\n1. **Developer Portfolios**: Customizable profiles with project showcases, GitHub integration, skills matrix, and live code preview (CodeSandbox embed).\n2. **Job Posting & Applications**: Company job listings with detailed requirements, one-click applications, and application tracking.\n3. **AI Resume Scorer**: OpenAI GPT-4 integration to analyze resumes against job descriptions, scoring match percentage and providing improvement suggestions.\n4. **Intelligent Job Matching**: ML-based recommendation system matching developers to jobs based on skills, experience, and preferences.\n5. **Real-Time Chat**: Socket.io-powered messaging between recruiters and candidates with typing indicators and read receipts.\n6. **File Upload & Parsing**: Resume upload with PDF parsing to extract skills, experience, and education automatically.\n7. **Analytics Dashboard**: Recruiter insights on application funnel, time-to-hire, and candidate quality metrics.\n8. **Search & Filters**: Advanced search with Elasticsearch for instant candidate/job discovery.",
        outcome: "Improved candidate-job match rate from 40% to 78% through AI-powered matching. Reduced recruiter screening time by 65% with automated resume scoring. Facilitated 200+ successful hires in first 6 months. Real-time chat increased recruiter-candidate engagement by 3x compared to email-based communication. Platform hosts 1,000+ developer portfolios with 5,000+ job applications processed.",
        techDeepDive: "The AI resume scoring system uses OpenAI's GPT-4 API with custom prompts engineered to extract key skills, experience level, and match percentage. I implemented a caching layer (Redis) to avoid redundant API calls for similar job descriptions, reducing costs by 70%. The real-time chat uses Socket.io with Redis adapter for horizontal scaling across multiple server instances. For the live code preview, I integrated CodeSandbox's embed API with iframe sandboxing for security. The recommendation engine uses TF-IDF vectorization on job descriptions and developer skills, calculating cosine similarity for matching scores."
    },
    {
        slug: "credit-risk-modeling-bnpl",
        title: "Credit Risk Scoring for BNPL",
        subtitle: "Basel II Compliant Lending Model",
        description: "Credit scoring model for Bati Bank's buy-now-pay-later service. Predicts customer default probability using e-commerce transaction data, adhering to Basel II regulatory standards.",
        tags: ["Credit Scoring", "Logistic Regression", "WoE", "Basel II", "Risk Management"],
        image: "/project-dashboard.png",
        category: "FinTech",
        demoUrl: "#",
        repoUrl: "https://github.com/gworku/credit-risk-modeling-end-to-end",
        challenge: "Bati Bank needed a credit scoring model to launch a BNPL service for e-commerce customers. The model had to comply with Basel II regulations, requiring interpretability and auditability. Traditional credit bureau data was unavailable, so the model had to rely solely on e-commerce behavioral data.",
        solution: "Developed a Basel II-compliant credit scoring system:\n\n1. **Proxy Variable Engineering**: Created credit-relevant features from e-commerce data (purchase frequency, average order value, return rates, payment punctuality).\n2. **Weight of Evidence (WoE) Encoding**: Transformed categorical variables using WoE to maintain monotonic relationships with default risk.\n3. **Logistic Regression Model**: Chose interpretability over black-box models to meet regulatory requirements.\n4. **Scorecard Development**: Converted log-odds to a 300-850 credit score scale for business use.\n5. **Model Validation**: Performed Kolmogorov-Smirnov test, Gini coefficient analysis, and population stability index (PSI) monitoring.",
        outcome: "Delivered a production-ready credit scoring model with a Gini coefficient of 0.68 and KS statistic of 0.42. The model enabled Bati Bank to approve 65% of BNPL applications while maintaining a default rate below 3%.",
        techDeepDive: "The trade-off between model complexity and interpretability was critical. While Gradient Boosting achieved 5% higher AUC, I chose Logistic Regression with WoE encoding because regulators require clear explanations for credit denials. I implemented custom binning algorithms to optimize WoE transformations, ensuring each bin had sufficient sample size and monotonic default rate trends."
    },
    {
        slug: "rag-chatbot-financial-complaints",
        title: "RAG-Powered Financial Complaints Chatbot",
        subtitle: "AI Assistant for Regulatory Compliance",
        description: "Internal AI tool for CrediTrust Financial using Retrieval-Augmented Generation (RAG) to provide evidence-backed answers about customer complaints from the CFPB database.",
        tags: ["RAG", "LangChain", "FAISS", "OpenAI", "NLP"],
        image: "/project-dashboard.png",
        category: "AI/ML",
        demoUrl: "#",
        repoUrl: "https://github.com/gworku/rag-chatbot-financial-complaints",
        challenge: "Financial institutions receive thousands of customer complaints, making it difficult for compliance teams to quickly retrieve relevant historical cases. Traditional keyword search fails to capture semantic similarity, and LLMs alone hallucinate facts without grounding in real data.",
        solution: "Built a Retrieval-Augmented Generation (RAG) system:\n\n1. **Data Preprocessing**: Cleaned and filtered 500k+ CFPB complaints, removing duplicates and standardizing text.\n2. **Text Chunking**: Split long complaints into semantically coherent chunks using recursive character splitting.\n3. **Embedding & Indexing**: Generated embeddings using OpenAI's text-embedding-ada-002 and indexed them in FAISS for fast similarity search.\n4. **RAG Pipeline**: Implemented a retrieval-augmented generation flow where user queries retrieve top-k relevant complaints, which are then fed to GPT-4 for synthesized answers.\n5. **Evaluation**: Measured retrieval precision, answer relevance, and factual grounding using RAGAS metrics.",
        outcome: "The chatbot reduced complaint research time from 30 minutes to under 2 minutes. Compliance officers reported 85% satisfaction with answer quality, and the system achieved 92% factual accuracy on a held-out test set.",
        techDeepDive: "Optimizing the chunk size was crucial for retrieval quality. I experimented with chunk sizes from 256 to 1024 tokens and found that 512 tokens with 50-token overlap provided the best balance between context preservation and retrieval precision. I also implemented a re-ranking step using a cross-encoder model to improve the top-3 retrieval accuracy by 15%."
    },
    {
        slug: "telegram-health-data-platform",
        title: "Ethiopian Medical Data Warehouse",
        subtitle: "End-to-End Health Analytics Platform",
        description: "Data platform for Kara Solutions that scrapes Ethiopian medical business data from Telegram, performs object detection with YOLOv8, transforms data with dbt, and exposes insights via FastAPI. Orchestrated with Dagster.",
        tags: ["Telegram API", "YOLOv8", "dbt", "Dagster", "FastAPI", "PostgreSQL"],
        image: "/project-dashboard.png",
        category: "Data Engineering",
        demoUrl: "#",
        repoUrl: "https://github.com/gworku/telegram-health-data-platform-dbt-dagster-yolov8",
        challenge: "Ethiopian medical businesses primarily advertise on Telegram, but there was no centralized platform to track trends, pricing, or product availability. Manual monitoring was time-consuming and error-prone. The challenge was to automate data collection, extract structured information from images, and provide actionable insights.",
        solution: "Engineered a full-stack data platform:\n\n1. **Data Collection**: Used Telethon library to scrape messages, images, and metadata from 50+ Ethiopian medical Telegram channels.\n2. **Object Detection**: Fine-tuned YOLOv8 to detect and classify medical products (syringes, masks, medications) in posted images.\n3. **Data Transformation**: Built dbt models to clean, deduplicate, and aggregate scraped data into a star schema data warehouse.\n4. **Orchestration**: Implemented Dagster pipelines to schedule daily scraping, ML inference, and data transformations.\n5. **API Layer**: Developed FastAPI endpoints to serve insights (trending products, price comparisons, churn predictions).",
        outcome: "The platform now tracks 10k+ daily messages across 50+ channels, providing real-time insights into the Ethiopian medical market. Kara Solutions uses the data to identify emerging trends and optimize their product offerings.",
        techDeepDive: "The biggest challenge was handling Telegram's rate limits and ensuring data freshness. I implemented an exponential backoff retry mechanism and distributed the scraping across multiple Telegram accounts to avoid IP bans. For YOLOv8, I created a custom dataset of 2,000 labeled medical product images and achieved 87% mAP@0.5 after fine-tuning for 100 epochs."
    },
    {
        slug: "telegram-health-analytics-simple",
        title: "Telegram Health Data Pipeline",
        subtitle: "Simplified Medical Analytics",
        description: "Streamlined data pipeline for scraping Telegram health data, performing ML inference with YOLOv8, transforming with dbt, and exposing insights via FastAPI.",
        tags: ["Python", "Telegram", "YOLOv8", "dbt", "FastAPI"],
        image: "/project-dashboard.png",
        category: "Data Engineering",
        demoUrl: "#",
        repoUrl: "https://github.com/gworku/telegram-health-data-platform",
        challenge: "Building on the success of the comprehensive health data platform, there was a need for a lighter, more maintainable version that could be deployed quickly for smaller-scale analytics projects.",
        solution: "Created a simplified pipeline:\n\n1. **Telegram Scraping**: Automated message collection from health-related Telegram channels.\n2. **ML Inference**: Integrated YOLOv8 for object detection in medical images.\n3. **Data Transformation**: Used dbt for data cleaning and aggregation.\n4. **API Deployment**: Exposed insights through FastAPI with health check and churn prediction endpoints.\n5. **Dockerization**: Containerized the entire stack for easy deployment.",
        outcome: "Reduced deployment time from days to hours. The simplified architecture made it easier for junior developers to contribute and maintain the codebase.",
        techDeepDive: "I optimized the Docker build process by using multi-stage builds, reducing the final image size from 2.5GB to 800MB. This significantly improved deployment speed and reduced cloud hosting costs."
    }
];
