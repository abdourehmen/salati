import React, { useEffect } from 'react';
import styles from './PageTransition.module.css';

export default function PageTransition({ path, children }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [path]);

  return (
    <>
      <div key={`bar-${path}`} className={styles.glassSweepBar} />
      <div key={path} className={styles.pageTransitionWrapper}>
        {children}
      </div>
    </>
  );
}