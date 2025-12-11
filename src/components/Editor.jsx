import React from 'react';
import Editor from '@monaco-editor/react';
import styles from './Editor.module.css';

const CodeEditor = ({ language, code, onChange }) => {
  return (
    <div className={styles.editorContainer}>
      <Editor
        height="100%"
        language={language === 'mongodb' ? 'javascript' : language} // Monaco doesn't have 'mongodb', use JS
        value={code}
        theme="vs-dark"
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'Fira Code', monospace",
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 16 }
        }}
      />
    </div>
  );
};

export default CodeEditor;
