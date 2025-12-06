export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    tags: string[];
    content: string;
}

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: "from-notebook-to-production",
        title: "From Notebook to Production: Serving Scikit-Learn Models with Express.js",
        excerpt: "Jupyter Notebooks are great for experimentation, but how do you deploy that model to the web? Learn how to wrap a pickled model in a Flask/Node.js API.",
        date: "Dec 01, 2025",
        readTime: "8 min read",
        tags: ["Machine Learning", "Node.js", "API", "Deployment"],
        content: `
      ## The Gap Between Science and Engineering
      
      Data Scientists live in Jupyter Notebooks. It's a fantastic environment for exploratory data analysis (EDA) and model tuning. You have your dataframes, your charts, and your cells executing sequentially.
      
      But what happens when you have a trained model with 95% accuracy? You can't just email the \`.ipynb\` file to the frontend team. You need to turn that model into an API endpoint that can accept JSON input and return predictions.
      
      ## Step 1: Serialization (Pickling)
      
      The first step is to save the state of your trained model. In Python's Scikit-Learn ecosystem, we use \`pickle\` or \`joblib\`.
      
      \`\`\`python
      import joblib
      # Train your model
      model.fit(X_train, y_train)
      # Save it
      joblib.dump(model, 'model.pkl')
      \`\`\`
      
      ## Step 2: building the API
      
      Now we need a lightweight server to load this file and listen for requests. While you can use Node.js to spawn a Python process, it's often cleaner to microservice it.
      
      Using **Flask** (Python) allows you to keep the ML logic native, while **Express.js** (Node) acts as the Gateway/Orchestrator.
      
      ## Architecture
      
      1. **Flask Service**: Loads \`model.pkl\` on startup. Exposes \`/predict\` endpoint.
      2. **Express Gateway**: Handles Auth, Rate Limiting, and Validation. Forwards valid requests to Flask.
      
      This separation of concerns allows your ML service to crash (it happens!) without taking down the entire web server.
    `
    },
    {
        slug: "scalable-dashboards-react-d3",
        title: "Building Scalable Dashboards with React and D3.js",
        excerpt: "Rendering 10,000 data points without freezing the browser. Techniques for virtualization, canvas rendering, and efficient state management.",
        date: "Nov 15, 2025",
        readTime: "12 min read",
        tags: ["React", "D3.js", "Performance", "Frontend"],
        content: `
      ## The DOM is Slow
      
      When building analytics dashboards, the naive approach is to map over your data array and render an SVG \`<circle>\` for every data point.
      
      \`\`\`jsx
      {data.map(d => <circle cx={x(d.x)} cy={y(d.y)} r={5} />)}
      \`\`\`
      
      This works fine for 100 points. It starts to lag at 1,000. At 10,000, your browser tab freezes. Why? Because the DOM is heavy. Every element has event listeners, styles, and layout calculations.
      
      ## Solution 1: Canvas
      
      D3.js is not tied to SVG. It is a library for binding data to the document. You can bind data to a Canvas context just as easily.
      
      Canvas renders pixels, not DOM nodes. You can draw 100,000 particles at 60fps if you know what you're doing.
      
      ## Solution 2: Virtualization
      
      If you must use SVG (for interaction/accessibility), use windowing (or virtualization). Only render the elements that are currently inside the viewport.
      
      libraries like \`react-window\` combined with D3 scales can deliver snappy interfaces even with massive datasets.
    `
    },
    {
        slug: "why-full-stack-matters-for-data-science",
        title: "Why Data Scientists Need to Understand Full-Stack Development",
        excerpt: "Stop building models that sit on a shelf. Understanding the deployment pipeline makes you complete product owner.",
        date: "Oct 28, 2025",
        readTime: "6 min read",
        tags: ["Career", "Data Science", "Full-Stack"],
        content: `
      ## The "Throw It Over the Wall" Mentality
      
      Traditionally, Data Scientists build models and then hand them off to Data Engineers or ML Engineers to deploy. This creates friction.
      
      - The Engineer doesn't understand the model's inputs/outputs.
      - The Scientist doesn't understand why their model is "too slow" for production.
      
      ## The Full-Stack Advantage
      
      When you understand the full stack, you design better models.
      
      1. **Latency Awareness**: You know that a model taking 2 seconds to infer is useless for a real-time search bar.
      2. **Data Availability**: You know what data is actually available in the production database vs. your clean CSV.
      3. **Error Handling**: You can design how the UI should react when the model is 60% confident vs 90% confident.
      
      Becoming a "Full-Stack AI Engineer" doesn't mean you need to be a CSS wizard. It means understanding the lifecycle of data from the database to the pixels on the screen.
    `
    }
];
