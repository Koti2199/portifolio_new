import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Intelligent Medical Blog Generation",
    category: "Clinical NLP & Blog Classification System",
    tools: "Python, LLMs, NLP, LangChain, Clinical Data Processing, Text Classification",
    image: "/images/projects/medical_blog.png",
    github: "https://github.com/Koti2199/Medical_Text_Analyzer",
    demo: "https://huggingface.co/spaces/KOTI614/Medical_text_Analyser"
  },
  {
    title: "Plant Leaf Health Diagnosis",
    category: "Plant Disease Classification System",
    tools: "Python, TensorFlow, CNN, Image Classification, Deep Learning",
    image: "/images/projects/plant-leaf.png",
    github: "https://github.com/Koti2199/LeafCare-CNN_Based-Plant-Disease-Detection"
  },
  {
    title: "Traffic Flow Prediction System",
    category: "Deep Learning Traffic Forecasting",
    tools: "Python, TensorFlow, LSTM, Pandas, NumPy, Matplotlib",
    image: "/images/projects/traffic-flow-prediction.png",
    github: "https://github.com/Koti2199/Traffic-Flow-Prediction"
  },
  {
    title: "Cinematic Trends",
    category: "Global Box Office Genre Insights",
    tools: "Python, Pandas, Data Visualization, Plotly, Streamlit",
    image: "/images/projects/cinema.png",
    github: "https://github.com/Koti2199/CinematicTrends-Global-Box-Office-Genre-Insights"
  },
  {
    title: "Sleep Health Dashboard",
    category: "Sleep Health & Lifestyle Visualization",
    tools: "Python, Pandas, Data Visualization, Plotly, Streamlit",
    image: "/images/projects/data_viz.png",
    github: "https://github.com/Koti2199/website_for_data_visualization",
    demo: "https://koti2199.github.io/website_for_data_visualization/"
  },
  {
    title: "Smog Sense",
    category: "Air Pollution Analysis & Forecasting in India",
    tools: "Python, Pandas, NumPy, Matplotlib, Seaborn, Machine Learning",
    image: "/images/projects/airpollution.png",
    github: "https://github.com/Koti2199/SmogSense-Air-Pollution-Analysis-Forecasting-in-India"
  },
  
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        <div className="carousel-actions">
  {project.github && (
    <a
      className="github-link"
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>
  )}

  {project.demo && (
    <a
      className="demo-link"
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
    >
      Live Demo
    </a>
  )}
</div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
