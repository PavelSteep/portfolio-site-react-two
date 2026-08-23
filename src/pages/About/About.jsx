import React from 'react';
import Layout from '../../components/Layouts/Layout';
import '../../styles/AboutStyle.css';

function About() {
  return (
    <Layout>
      <section className="about_section">
        <div className="container about_block">
          <h1>About Me</h1>

          <p>
            I am a 3D Environment Artist focused on creating realistic and atmospheric environments for games and interactive projects. My expertise includes environment modeling, modular assets, texturing, lighting, and scene composition. In addition to environments, I work with 3D graphics, animation, and development using Blender and Unity, creating models, game assets, characters, and animations that bring scenes to life through realistic motion and interaction.
          </p>

          <p>
            I use the full modeling pipeline in my workflow: sculpting, retopology, UV mapping, texturing, lighting, and animation. My background in programming and training as a Full Stack Developer helps me better understand the technical side of development, quickly learn new tools, and approach problem‑solving with flexibility.
          </p>

          <p>
            Beyond 3D art, I independently developed and deployed my interactive portfolio website using React, Bootstrap, Vite, and Vercel.
          </p>

          <p>
            I am responsible, disciplined, and detail‑oriented, always striving for high‑quality results. My previous experience as a sales manager strengthened my communication and negotiation skills, as well as my ability to understand client needs and deliver results.
          </p>

          <p>
             My main goal is to grow as a 3D artist, contribute to exciting projects, and continue professional development. In the future, I aim to reach the level of a versatile technical artist, combining artistic and technical aspects of development, working with game pipelines, optimization, shaders, and collaboration between art teams and developers.
          </p>

        </div>
      </section>
    </Layout>
  );
}

export default About;