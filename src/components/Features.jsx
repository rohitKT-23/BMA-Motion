import React from 'react';
import styles from '../styles/Features.module.css';
import { FaRocket, FaPuzzlePiece, FaShieldAlt } from 'react-icons/fa';


const Features = () => {
  const featureList = [
    {
      icon: <FaRocket className={styles.icon} />,
      title: 'Fast Performance',
      description: 'Optimized for speed and reliability across all devices.',
    },
    {
      icon: <FaPuzzlePiece className={styles.icon} />,
      title: 'Easy Integration',
      description: 'Seamlessly connect with your favorite tools and platforms.',
    },
    {
      icon: <FaShieldAlt className={styles.icon} />,
      title: 'Secure & Reliable',
      description: 'Top-level security to protect your data and privacy.',
    }
  ];

  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Our Features</h2>
        <div className={styles.grid}>
          {featureList.map((feature, index) => (
            <div key={index} className={styles.card} data-aos="zoom-in">
              {feature.icon}
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
