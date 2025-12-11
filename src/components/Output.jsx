import React from 'react';
import styles from './Output.module.css';

const Output = ({ output, error }) => {
  return (
    <div className={styles.outputContainer}>
      <div className={styles.outputHeader}>
        <span>Output</span>
      </div>
      <div className={styles.outputContent}>
        {error ? (
          <pre className={styles.errorText}>{error}</pre>
        ) : (
          <pre className={styles.outputText}>{output || 'Run code to see output...'}</pre>
        )}
      </div>
    </div>
  );
};

export default Output;
