import React from 'react';
import Layout from '../../components/Layouts/Layout';
import '../../styles/BlogStyle.css';

function Blog() {
  return (
    <Layout>
      <div className="blog_post">
        <h2>Low‑poly Castle Animation</h2>
        <p>Here I show how I created a stylized castle scene in Blender.</p>
        <div className="video_container">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/_rf7yb1OqR4"
            title="Castle Animation"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      <div className="blog_post">
        <h2>Cartoon‑style Car Animation</h2>
        <p>This video shows my stylized car project with cartoon proportions.</p>
        <div className="video_container">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/cNbcbqpIy8k"
            title="Advanced Car Demo"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      <div className="blog_post">
        <h2>Knight Battle Animation</h2>
        <p>A medieval battle scene created in Blender with low‑poly knights.</p>
        <div className="video_container">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/cNbcbqpIy8k"
            title="Knight Battle Animation"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </Layout>
  );
}

export default Blog;
