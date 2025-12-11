import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CodeEditor from './components/Editor';
import Output from './components/Output';
import { executeCode, loadPyodide } from './utils/executor';
import styles from './App.module.css';

const DEFAULT_CODE = {
  javascript: `// Welcome to CodConv
// Write your JavaScript code here

function greet(name) {
  console.log(\`Hello, \${name}!\`);
  return true;
}

greet('Developer');
console.log('Calculation:', 21 * 2);
`,
  python: `# Welcome to CodConv
# Write your Python code here

def greet(name):
    print(f"Hello, {name}!")

greet("Developer")
print(f"Calculation: {21 * 2}")
`,
  mongodb: `// MongoDB Query Example
// Note: This is a simulation

db.projects.find({
  status: "active"
}).limit(5);
`
};

function App() {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(DEFAULT_CODE['javascript']);
  const [output, setOutput] = useState('');
  const [error, setError] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isPyodideLoading, setIsPyodideLoading] = useState(false);

  useEffect(() => {
    // Preload Pyodide
    const load = async () => {
      setIsPyodideLoading(true);
      try {
        await loadPyodide();
      } catch (e) {
        console.error("Failed to load Pyodide", e);
      }
      setIsPyodideLoading(false);
    };
    load();
  }, []);

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(DEFAULT_CODE[newLang]);
    setOutput('');
    setError(null);
  };

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('');
    setError(null);

    try {
      const result = await executeCode(language, code);
      // Wait a bit if it was too fast to show the loading state (UX)
      if (language === 'python' && isPyodideLoading) {
         // Wait for pyodide
      }
      
      if (result instanceof Promise) {
          const resolved = await result;
          setOutput(resolved.output);
          setError(resolved.error);
      } else {
          setOutput(result.output);
          setError(result.error);
      }
    } catch (err) {
      setError(err.toString());
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className={styles.app}>
      <Header 
        language={language} 
        setLanguage={handleLanguageChange} 
        onRun={handleRun}
        isRunning={isRunning}
      />
      
      <main className={styles.main}>
        <div className={styles.editorPane}>
          <CodeEditor 
            language={language} 
            code={code} 
            onChange={(value) => setCode(value || '')} 
          />
        </div>
        
        <div className={styles.outputPane}>
          <Output output={output} error={error} />
        </div>
      </main>
    </div>
  );
}

export default App;
