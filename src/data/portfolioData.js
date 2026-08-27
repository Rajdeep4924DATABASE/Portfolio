export const personalInfo = {
  name: "Rajdeep Kumar",
  title: "AR/VR Developer & AI/ML Engineer",
  subTitle: "B.Tech Computer Science & Engineering (AI/ML) | Pre-final year",
  institution: "National Institute of Science and Technology (NIST), Berhampur",
  phone: "7970644423",
  email: "rajdeepkumar12a@gmail.com",
  linkedin: "https://linkedin.com/in/rajdeep-kumar",
  github: "https://github.com/Rajdeep4924DATABASE",
  githubUsername: "Rajdeep4924DATABASE",
  resumePath: "/Rajdeep_Kumar_Resume.pdf",
  profile: "Pre-final year B.Tech student in Computer Science and Engineering (AI/ML) at NIST, Berhampur, with hands-on experience across AI/ML, AR/VR development, and real-time 3D simulation. Skilled in Unity, Unreal Engine, and generative AI tooling, with a track record of building virtual environments and simulation projects grounded in strong programming fundamentals.",
  stats: [
    { label: "Key Projects", value: "5+" },
    { label: "Core Domains", value: "AI/ML & AR/VR" },
    { label: "Hackathons", value: "SIH 2025" },
    { label: "Recognitions", value: "Aereo.io & NIT Patna" }
  ]
};

export const skillCategories = [
  {
    title: "AR/VR & Game Development",
    icon: "Gamepad2",
    skills: [
      { name: "Unity Engine",    devicon: "devicon-unity-original",        color: "#ffffff" },
      { name: "Unreal Engine",   devicon: "devicon-unrealengine-original",  color: "#ffffff" },
      { name: "VR Development",  lucide: "Headset",                        color: "#00f0ff" },
      { name: "AR Development",  lucide: "Scan",                           color: "#a855f7" },
      { name: "XR Interaction",  lucide: "Gamepad2",                       color: "#10b981" },
    ]
  },
  {
    title: "AI / ML & GenAI",
    icon: "BrainCircuit",
    skills: [
      { name: "Machine Learning", lucide: "BrainCircuit",   color: "#00f0ff" },
      { name: "Deep Learning",    lucide: "Network",         color: "#a855f7" },
      { name: "Generative AI",    lucide: "Sparkles",        color: "#f59e0b" },
      { name: "LLM Fundamentals", lucide: "MessageSquare",   color: "#10b981" },
      { name: "ComfyUI",          lucide: "Workflow",        color: "#ec4899" },
    ]
  },
  {
    title: "3D & Graphics Rendering",
    icon: "Boxes",
    skills: [
      { name: "3D Modeling",       lucide: "Box",       color: "#00f0ff" },
      { name: "Real-Time Render",  lucide: "Monitor",   color: "#a855f7" },
      { name: "HDRP Pipeline",     lucide: "Layers",    color: "#10b981" },
      { name: "URP Pipeline",      lucide: "Cpu",       color: "#f59e0b" },
    ]
  },
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python",      devicon: "devicon-python-plain",     color: "#3b82f6" },
      { name: "Java",        devicon: "devicon-java-plain",        color: "#ef4444" },
      { name: "C++",         devicon: "devicon-cplusplus-plain",   color: "#00acd7" },
      { name: "C",           devicon: "devicon-c-plain",           color: "#a0a0a0" },
      { name: "JavaScript",  devicon: "devicon-javascript-plain",  color: "#f7df1e" },
    ]
  },
  {
    title: "Web Development",
    icon: "Globe",
    skills: [
      { name: "HTML5",     devicon: "devicon-html5-plain",     color: "#e34f26" },
      { name: "CSS3",      devicon: "devicon-css3-plain",      color: "#264de4" },
      { name: "React.js",  devicon: "devicon-react-original",  color: "#61dafb" },
      { name: "Vite",      devicon: "devicon-vite-original",   color: "#a855f7" },
      { name: "JavaScript",devicon: "devicon-javascript-plain",color: "#f7df1e" },
    ]
  },
  {
    title: "Tools & Platforms",
    icon: "Wrench",
    skills: [
      { name: "Git",             devicon: "devicon-git-plain",     color: "#f05032" },
      { name: "GitHub",          devicon: "devicon-github-original", color: "#ffffff" },
      { name: "ComfyUI Nodes",   lucide: "Workflow",               color: "#ec4899" },
      { name: "Unity Physics",   lucide: "Zap",                    color: "#00f0ff" },
      { name: "Flight Dynamics", lucide: "Wind",                   color: "#10b981" },
    ]
  }
];

export const projects = [
  {
    id: "vr-car-simulator",
    title: "VR Car Simulator",
    category: "AR/VR & Simulation",
    tech: ["Unity", "VR/XR", "C#", "Unity Physics"],
    highlight: "Real-time Driving Simulation",
    description: "Built an immersive virtual reality driving simulation in Unity featuring real-time vehicle physics, tactile steering response, and rich XR interaction systems.",
    features: [
      "Real-time vehicle dynamics and physics modeling",
      "Interactive steering wheel, pedals, and dashboard UI in VR",
      "Custom VR player controller tailored for head tracking and spatial comfort",
      "Optimized performance for high frame-rate immersive XR playback"
    ],
    demoType: "vr-sim"
  },
  {
    id: "drone-simulation",
    title: "Drone Simulation / Virtual Environment",
    category: "3D Simulation & Graphics",
    tech: ["Unity", "3D Simulation", "HDRP/URP", "Flight Dynamics"],
    highlight: "Recommended by Aereo.io",
    badge: "Industry Recommended",
    description: "Developed a realistic 3D drone simulation environment modeling real-time aerodynamic flight dynamics and spatial camera feeds; officially recognized and recommended by Aereo.io.",
    features: [
      "Aerodynamic flight dynamics simulation for multi-rotor drones",
      "Realistic environmental lighting, terrain, and wind effects",
      "Camera telematics feed simulation for aerial surveying and inspection",
      "Formally recommended by drone tech company Aereo.io"
    ],
    demoType: "drone-sim"
  },
  {
    id: "ai-psychiatrist-vr",
    title: "AI Psychiatrist Chatbot in VR",
    category: "AI + AR/VR",
    tech: ["Unity", "VR/XR", "AI/ML", "LLM Integration"],
    highlight: "Mental Health Support in Virtual Reality",
    badge: "Innovative VR AI",
    description: "Developed a VR-based AI chatbot simulating an empathetic psychiatrist in a calming virtual lounge for immersive mental health support and conversational therapy.",
    features: [
      "Conversational AI backend integrated into a 3D avatar",
      "Relaxing 3D VR environment designed to minimize anxiety and stress",
      "Spatial audio & subtle avatar micro-expressions",
      "Real-time voice and text speech processing interface"
    ],
    demoType: "psychiatrist-vr"
  },
  {
    id: "comfyui-workflows",
    title: "ComfyUI Generative AI Workflows",
    category: "Generative AI",
    tech: ["Generative AI", "ComfyUI", "Python", "Diffusion Models"],
    highlight: "Custom GenAI Image Pipelines",
    description: "Built and customized node-based generative AI workflows using ComfyUI to produce high-resolution texture maps, concept art, and rapid asset generation.",
    features: [
      "Modular node graph architecture for Stable Diffusion / SDXL models",
      "ControlNet & IP-Adapter pipelines for consistent character and environment rendering",
      "Custom python node tweaks for optimized VRAM usage and speed",
      "Automated texture map generation for 3D modeling pipelines"
    ],
    demoType: "genai"
  },
  {
    id: "travel-tourism-app",
    title: "Travel & Tourism App",
    category: "Smart India Hackathon",
    tech: ["Web Development", "JavaScript", "HTML/CSS", "SIH 2025"],
    highlight: "Smart India Hackathon (SIH) 2025 Project",
    badge: "SIH 2025",
    description: "Built a modern travel and tourism application designed to promote local heritage sites, intelligent route planning, and interactive travel recommendations.",
    features: [
      "Interactive destination discovery with search & filter",
      "Smart trip planner for customized itineraries",
      "Responsive, sleek design optimized for mobile and desktop",
      "Developed for Smart India Hackathon 2025"
    ],
    demoType: "travel-app"
  }
];

export const education = [
  {
    degree: "B.Tech, Computer Science & Engineering (AI & ML)",
    status: "Pre-final year",
    institution: "National Institute of Science and Technology (NIST), Berhampur",
    description: "Specializing in Artificial Intelligence, Machine Learning, Computer Vision, and immersive media systems."
  },
  {
    degree: "Intermediate (10+2)",
    status: "Completed",
    institution: "Central Public School",
    description: "Science stream with focus on Physics, Chemistry, and Mathematics."
  },
  {
    degree: "Matriculation (10th)",
    status: "Completed",
    institution: "Sri Krishna Public School",
    description: "Foundational education with academic excellence."
  }
];

export const awards = [
  {
    title: "Best Pitching Award",
    issuer: "NIT Patna Innovation & Design Bootcamp",
    icon: "Trophy",
    description: "Awarded for exceptional product presentation and technical solution modeling at the NIT Patna Innovation Bootcamp."
  },
  {
    title: "Industry Recommendation",
    issuer: "Aereo.io",
    icon: "CheckCircle2",
    description: "Received official recommendation for developing an advanced 3D Drone Simulation modeling real-time flight dynamics."
  },
  {
    title: "SIH 2025 Contender",
    issuer: "Smart India Hackathon",
    icon: "Award",
    description: "Created innovative Travel & Tourism solution for nationwide Hackathon competition."
  }
];

export const languages = ["English (Professional)", "Hindi (Native)", "Japanese (Basic)"];

export const interests = ["Coding & Prototyping", "Gaming (VR/XR)", "Sci-Fi Reading", "Travelling & Photography"];
