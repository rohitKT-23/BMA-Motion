import React from 'react';
import styles from '../styles/Hero.module.css';
import heroImage from '../assets/logo.png';

const Hero = () => {
  return (
    <section className={styles.hero} data-aos="fade-up">
      <div className={styles.content}>
        <div className={styles.text}>
          <h1>Welcome to Our Platform</h1>
          <p>Discover our amazing services and transform your workflow with modern solutions.</p>
          <button className={styles.cta}>Get Started</button>
        </div>
        <div className={styles.imageWrapper}>
          <img src={heroImage} alt="Hero visual" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
