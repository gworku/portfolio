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
        slug: "predictive-maintenance-dashboard",
        title: "Predictive Maintenance Dashboard",
        subtitle: "AI-Powered Real-Time Anomaly Detection",
        description: "An end-to-end AI application that predicts machinery failure in real-time. Features a Python Flask microservice for the ML model, a Node.js API gateway, and a React frontend for live data visualization.",
        tags: ["React", "Python", "Flask", "TensorFlow", "Docker"],
        image: "/project-dashboard.png",
        category: "Flagship",
        demoUrl: "#",
        repoUrl: "#",
        challenge: "Manufacturing plants face millions in losses due to unexpected machinery downtime. Traditional schedule-based maintenance is inefficient, leading to either unnecessary servicing or catastrophic failures. The challenge was to create a system that could ingest live sensor data, detect subtle anomalies indicative of wear, and alert operators before failure occurred—all with <500ms latency.",
        solution: "I built a microservices architecture to handle the high-throughput data stream. \n\n1. **Data Ingestion**: IoT sensors push data to a Kafka broker.\n2. **Inference Engine**: A containerized Python Flask service running a pre-trained LSTM (Long Short-Term Memory) TensorFlow model consumes the stream and computes anomaly scores.\n3. **API Gateway**: A Node.js/Express server aggregates these scores and manages WebSocket connections to the frontend.\n4. **Frontend**: A React dashboard visualizes the live health status of each machine using D3.js real-time charts.",
        outcome: "The system achieved a 94% accuracy in predicting failures 24 hours in advance. In pilot testing, this reduced unplanned downtime by 30% and maintenance costs by 15%. The dashboard's intuitive design allowed non-technical operators to make data-driven decisions instantly.",
        techDeepDive: "The hardest technical challenge was handling the 'Async Handoff' between the synchronous HTTP requests of the dashboard and the asynchronous nature of the ML inference. I solved this by implementing a Redis Pub/Sub layer. The API gateway publishes a job ID, the ML worker processes it and publishes the result back to a dedicated channel, which the gateway subscribes to and forwards to the client via Socket.io. This ensured non-blocking performance even under heavy load."
    },
    {
        slug: "bi-analytics-platform",
        title: "Real-Time BI Analytics Platform",
        subtitle: "Enterprise Intelligence at Scale",
        description: "A comprehensive business intelligence solution processing over 1M+ records. Implements complex SQL aggregations, secure role-based auth, and interactive charts using D3.js and Recharts.",
        tags: ["Next.js", "PostgreSQL", "D3.js", "Redis", "Auth.js"],
        image: "/project-dashboard.png",
        category: "Full-Stack + Data",
        demoUrl: "#",
        repoUrl: "#",
        challenge: "The client needed to visualize sales and inventory data across 50+ regions in real-time. The existing solution was a monolithic Excel-based report that took 4 hours to generate. The goal was to reduce this to near-instantaneous reporting while ensuring strict data access controls based on user roles.",
        solution: "Developed a Next.js application with a PostgreSQL backend. \n\n1. **Database Optimization**: Utilized Materialized Views and Indexing to speed up complex aggregation queries (SUM, AVG, GROUP BY) on the 1M+ row dataset.\n2. **Caching**: implemented Redis caching for frequently accessed summary markers.\n3. **Security**: Integrated Auth.js with custom middleware to enforce Row-Level Security (RLS), ensuring regional managers could only see data for their specific territories.",
        outcome: "Reduced reporting time from 4 hours to <2 seconds. The platform is now used by 200+ employees daily. The secure role-based access satisfied all corporate compliance requirements.",
        techDeepDive: "Optimizing the SQL queries was key. Usage of `EXPLAIN ANALYZE` revealed that a sequential scan was killing performance on the 'Sales by Region' query. I added a composite B-Tree index on `(region_id, transaction_date)` which reduced the query cost by 98%."
    },
    {
        slug: "nlp-sentiment-analyzer",
        title: "NLP Sentiment Analyzer",
        subtitle: "Understanding Customer Voice via Transformers",
        description: "A natural language processing tool that analyzes customer feedback sentiment. Deployed as a serverless function, it processes text inputs and returns sentiment scores with confidence intervals.",
        tags: ["PyTorch", "FastAPI", "Transformers", "AWS Lambda"],
        image: "/project-dashboard.png",
        category: "AI/ML",
        demoUrl: "#",
        repoUrl: "#",
        challenge: "A retail client received thousands of unstructured text reviews daily but couldn't quantify customer satisfaction trends automatically. They needed a lightweight, scalable API to score sentiment (Positive/Negative/Neutral) for every incoming review.",
        solution: "Fine-tuned a DistilBERT model on the Hugging Face library for specific domain terminology. Deployed the model using a Serverless pattern on AWS Lambda (via container image support) to handle burst traffic without paying for idle GPU time. Exposed via FastAPI.",
        outcome: "Processed 50k+ reviews in the first month. The 'Voice of Customer' dashboard now allows the product team to correlate product launches with real-time sentiment shifts.",
        techDeepDive: "Model quantization was necessary to fit the BERT model within AWS Lambda's memory limits. I applied dynamic quantization to reduce the model size by 40% with negligible accuracy loss, improving cold-start times significantly."
    },
    {
        slug: "distributed-etl-pipeline",
        title: "Distributed ETL Pipeline",
        subtitle: "Orchestrating Big Data Flows",
        description: "A system design visualization of a high-throughput ETL pipeline. Handles data ingestion, transformation, and loading into a data warehouse, orchestrated with Airflow and containerized with Docker.",
        tags: ["Docker", "Kubernetes", "Apache Airflow", "Kafka"],
        image: "/project-dashboard.png",
        category: "System Design",
        demoUrl: "#",
        repoUrl: "#",
        challenge: "Data leakage and inconsistency were plaguing the analytics team due to fragile cron-job based scripts. The system needed a robust, retry-capable orchestration layer to handle data ingestion from 5 different third-party APIs.",
        solution: "Designed a DAG (Directed Acyclic Graph) workflow using Apache Airflow. \n\n1. **Extraction**: Parallel tasks fetch data from APIs.\n2. **Transformation**: Pandas/Polars scripts clean and normalize data.\n3. **Loading**: Bulk insert into a Snowflake Data Warehouse.\nAll running on a Kubernetes cluster for scalability.",
        outcome: "Data reliability increased to 99.9%. The visual DAG interface allowed the team to instantly identify and debug failed steps, reducing maintenance time by 80%.",
        techDeepDive: "Managing dependencies between tasks was critical. I used Airflow's XComs (Cross-Communication) to pass metadata (row counts, timestamps) between tasks, implementing a 'Short-Circuit' operator to halt the pipeline early if data validation checks failed."
    }
];
