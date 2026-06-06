import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

export const BackendStatus: React.FC = () => {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [message, setMessage] = useState('');

  const checkBackend = async () => {
    setStatus('checking');
    try {
      const response = await fetch('http://localhost:8080/api/announcements', {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
      });
      
      if (response.ok) {
        setStatus('online');
        setMessage('Backend is running');
      } else {
        setStatus('offline');
        setMessage(`Backend responded with status: ${response.status}`);
      }
    } catch (error: any) {
      setStatus('offline');
      setMessage(error.message || 'Cannot connect to backend');
    }
  };

  useEffect(() => {
    checkBackend();
    const interval = setInterval(checkBackend, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  if (status === 'online') return null;

  return (
    <Alert variant="destructive" className="mb-4">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Backend Connection Error</AlertTitle>
      <AlertDescription className="space-y-2">
        <p>{message || 'Cannot connect to backend server'}</p>
        <div className="text-sm space-y-1">
          <p className="font-semibold">Please start your Spring Boot backend:</p>
          <code className="block bg-black/10 p-2 rounded text-xs">
            cd /path/to/backend<br />
            mvn spring-boot:run
          </code>
        </div>
        <Button size="sm" variant="outline" onClick={checkBackend} className="mt-2">
          {status === 'checking' ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : null}
          Check Again
        </Button>
      </AlertDescription>
    </Alert>
  );
};