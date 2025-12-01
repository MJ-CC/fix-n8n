import React, { useState, useEffect } from 'react';
import { MaintenanceForm } from './components/MaintenanceForm';
import { ConfigModal } from './components/ConfigModal';

const App: React.FC = () => {
  const [webhookUrl, setWebhookUrl] = useState<string>('');
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false);

  // Load URL from local storage on mount
  useEffect(() => {
    const storedUrl = localStorage.getItem('n8n_webhook_url');
    if (storedUrl) {
      setWebhookUrl(storedUrl);
    }
  }, []);

  const handleSaveConfig = (url: string) => {
    setWebhookUrl(url);
    localStorage.setItem('n8n_webhook_url', url);
    setIsConfigOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <MaintenanceForm 
        webhookUrl={webhookUrl}
        onOpenConfig={() => setIsConfigOpen(true)}
      />

      <ConfigModal 
        isOpen={isConfigOpen} 
        onClose={() => setIsConfigOpen(false)} 
        onSave={handleSaveConfig}
        currentUrl={webhookUrl}
      />
      
      {!webhookUrl && (
        <p className="mt-4 text-xs text-gray-400">
          點擊右上角齒輪設定 n8n Webhook URL
        </p>
      )}
    </div>
  );
};

export default App;