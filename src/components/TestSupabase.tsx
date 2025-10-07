import React, { useState } from 'react';
import { testConnection, testAllForms } from '../lib/supabase';
import { CheckCircle, XCircle, Play, Database } from 'lucide-react';

function TestSupabase() {
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [formsStatus, setFormsStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [results, setResults] = useState<string[]>([]);

  const addResult = (message: string) => {
    setResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const testConnectionHandler = async () => {
    setConnectionStatus('testing');
    addResult('Testing Supabase connection...');
    
    try {
      const success = await testConnection();
      if (success) {
        setConnectionStatus('success');
        addResult('✅ Connection successful');
      } else {
        setConnectionStatus('error');
        addResult('❌ Connection failed');
      }
    } catch (error) {
      setConnectionStatus('error');
      addResult(`❌ Connection error: ${error}`);
    }
  };

  const testFormsHandler = async () => {
    setFormsStatus('testing');
    addResult('Testing all form submissions...');
    
    try {
      const success = await testAllForms();
      if (success) {
        setFormsStatus('success');
        addResult('✅ All forms working correctly');
      } else {
        setFormsStatus('error');
        addResult('❌ Some forms failed');
      }
    } catch (error) {
      setFormsStatus('error');
      addResult(`❌ Forms test error: ${error}`);
    }
  };

  const clearResults = () => {
    setResults([]);
    setConnectionStatus('idle');
    setFormsStatus('idle');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'testing':
        return <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      default:
        return <Database className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-white rounded-lg shadow-xl border p-4 max-w-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Supabase Test Panel</h3>
        <button
          onClick={clearResults}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Clear
        </button>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <button
            onClick={testConnectionHandler}
            disabled={connectionStatus === 'testing'}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {getStatusIcon(connectionStatus)}
            <span>Test Connection</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={testFormsHandler}
            disabled={formsStatus === 'testing'}
            className="flex items-center space-x-2 px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
          >
            {getStatusIcon(formsStatus)}
            <span>Test All Forms</span>
          </button>
        </div>
      </div>
      
      {results.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded max-h-40 overflow-y-auto">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Test Results:</h4>
          <div className="space-y-1">
            {results.map((result, index) => (
              <div key={index} className="text-xs text-gray-600 font-mono">
                {result}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TestSupabase;