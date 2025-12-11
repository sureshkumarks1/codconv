import React from 'react';
import { Play, Code2 } from 'lucide-react';
import styles from './Header.module.css';

const Header = ({ language, setLanguage, onRun, isRunning }) => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Code2 className={styles.logoIcon} size={28} />
        <span className={styles.logoText}>codconv</span>
      </div>

      <div className={styles.controls}>
        <select 
          className={styles.languageSelect}
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="mongodb">MongoDB (Query)</option>
        </select>

        <button 
          className={styles.runButton}
          onClick={onRun}
          disabled={isRunning}
        >
          <Play size={16} fill="currentColor" />
          {isRunning ? 'Running...' : 'Run Code'}
        </button>
      </div>
    </header>
  );
};

export default Header;
