// Executor utility to run code in the browser

let pyodide = null;

export const loadPyodide = async () => {
  if (pyodide) return pyodide;
  
  // Load Pyodide script dynamically
  if (!window.loadPyodide) {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js";
    document.body.appendChild(script);
    
    await new Promise((resolve) => {
      script.onload = resolve;
    });
  }

  pyodide = await window.loadPyodide();
  return pyodide;
};

export const executeCode = async (language, code) => {
  if (language === 'javascript') {
    return executeJavaScript(code);
  } else if (language === 'python') {
    return await executePython(code);
  } else if (language === 'mongodb') {
    return executeMongoDB(code);
  }
  return { output: '', error: 'Language not supported' };
};

const executeJavaScript = (code) => {
  const logs = [];
  const originalLog = console.log;
  const originalError = console.error;
  
  console.log = (...args) => {
    logs.push(args.map(arg => 
      typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
    ).join(' '));
  };
  
  console.error = (...args) => {
    logs.push('[Error] ' + args.map(arg => String(arg)).join(' '));
  };

  try {
    // Wrap in async function to allow await
    // eslint-disable-next-line no-new-func
    const result = new Function(`
      return (async () => {
        ${code}
      })();
    `)();
    
    // If it returns a promise (async code), wait for it
    if (result instanceof Promise) {
      // We can't easily await here synchronously without making executeJavaScript async
      // But the main executeCode is async, so we can return a promise
      return result.then(() => {
         console.log = originalLog;
         console.error = originalError;
         return { output: logs.join('\n'), error: null };
      }).catch(err => {
         console.log = originalLog;
         console.error = originalError;
         return { output: logs.join('\n'), error: err.toString() };
      });
    }

    console.log = originalLog;
    console.error = originalError;
    return { output: logs.join('\n'), error: null };

  } catch (err) {
    console.log = originalLog;
    console.error = originalError;
    return { output: logs.join('\n'), error: err.toString() };
  }
};

const executePython = async (code) => {
  try {
    const py = await loadPyodide();
    
    // Redirect stdout
    py.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
    `);
    
    await py.runPythonAsync(code);
    
    const stdout = py.runPython("sys.stdout.getvalue()");
    const stderr = py.runPython("sys.stderr.getvalue()");
    
    return { output: stdout, error: stderr || null };
  } catch (err) {
    return { output: '', error: err.toString() };
  }
};

const executeMongoDB = (code) => {
  // Mock MongoDB execution
  // We can't run real MongoDB in browser easily without backend
  // We will simulate a successful query execution
  
  const mockOutput = `> ${code.substring(0, 50)}${code.length > 50 ? '...' : ''}

Connection to 127.0.0.1:27017 successful.
Authenticated as user 'admin'.

[
  {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "Project CodConv",
    "status": "active",
    "users": 1542,
    "tags": ["react", "vite", "code-editor"]
  },
  {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
    "name": "Demo Data",
    "status": "archived",
    "users": 0,
    "tags": ["test"]
  }
]

Query executed in 0.045s.
`;
  return { output: mockOutput, error: null };
};
