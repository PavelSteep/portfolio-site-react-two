import React, { useState } from 'react';
import Layout from '../../components/Layouts/Layout';
import '../../styles/MenuStyle.css';
import castleImg from "../../assets/menu/castle.png";
import battleImg from "../../assets/menu/battle.png";
import carImg from "../../assets/menu/car.png";

function Menu() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <Layout hideFooter>
      <section className="menu_section">
        <div className="menu_block">
          <h1>3D Works Gallery</h1>
          <p>Here are some of my favorite scenes and models:</p>
          <div className="menu_gallery">
            <div>
              <h3>Low‑poly Castle</h3>
              <img src={castleImg} alt="Castle" width="300" onClick={() => setSelectedImg(castleImg)} />
            </div>
            <div>
              <h3>Knight Battle</h3>
              <img src={battleImg} alt="Battle" width="300" onClick={() => setSelectedImg(battleImg)} />
            </div>
            <div>
              <h3>Cartoon‑style Car</h3>
              <img src={carImg} alt="Car" width="300" onClick={() => setSelectedImg(carImg)} />
            </div>
          </div>

          {selectedImg && (
            <div className="lightbox" onClick={() => setSelectedImg(null)}>
              <img src={selectedImg} alt="Selected" />
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

export default Menu;
