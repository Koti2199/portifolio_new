import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Wipro</h5>
              </div>
              <h3>2019</h3>
            </div>
            <p>
            Developed and maintained RESTful APIs using ASP.NET Core and C# supporting high-volume transaction systems. Built responsive user interfaces using HTML, CSS, Bootstrap, and TypeScript and implemented secure authentication workflows using OAuth2 and IBM DataPower. Integrated payment services with PayPal and MasterCard while improving application reliability through automated testing and Agile delivery practices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Systems Engineer</h4>
                <h5>Infosys Pvt Ltd</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
            Developed enterprise web applications using ASP.NET Core, C#, and Angular for large-scale business platforms serving thousands of users. Built and optimized REST APIs and SQL Server queries to improve system performance and data processing efficiency. Implemented CI/CD pipelines using Azure DevOps and collaborated with cross-functional teams to deliver stable and scalable releases.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Jhonson & Jhonson</h5>
              </div>
              <h3>Now</h3>
            </div>
            <p>
            Building and enhancing enterprise applications using ASP.NET Core, React, and SQL Server to support internal operational workflows. Developing secure Web APIs handling thousands of daily requests, optimizing database performance, and improving system stability through production issue resolution. Managing deployments through Azure DevOps pipelines and Azure services including Azure SQL, Blob Storage, and Key Vault.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
