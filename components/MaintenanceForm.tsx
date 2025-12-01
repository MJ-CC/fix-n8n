import React, { useState } from 'react';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { MaintenanceRecord, SubmissionStatus } from '../types';
import { submitToN8n } from '../services/n8nService';

interface MaintenanceFormProps {
  webhookUrl: string;
  onOpenConfig: () => void;
}

export const MaintenanceForm: React.FC<MaintenanceFormProps> = ({ webhookUrl, onOpenConfig }) => {
  const [formData, setFormData] = useState<MaintenanceRecord>({
    project: '',
    faultStatus: '',
    process: '',
    suggestion: '',
    timestamp: ''
  });

  const [status, setStatus] = useState<SubmissionStatus>(SubmissionStatus.IDLE);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.project.trim()) {
      alert('請填寫工案名稱');
      return;
    }

    if (!webhookUrl) {
      const confirmSetup = window.confirm('尚未設定 API 網址 (n8n webhook)。是否現在設定？');
      if (confirmSetup) {
        onOpenConfig();
      }
      return;
    }

    setStatus(SubmissionStatus.LOADING);
    setErrorMessage('');

    const submissionData = {
      ...formData,
      timestamp: new Date().toISOString()
    };

    try {
      await submitToN8n(webhookUrl, submissionData);
      setStatus(SubmissionStatus.SUCCESS);
      setFormData({
        project: '',
        faultStatus: '',
        process: '',
        suggestion: '',
        timestamp: ''
      });
      // Reset success message after 3 seconds
      setTimeout(() => setStatus(SubmissionStatus.IDLE), 3000);
    } catch (error) {
      setStatus(SubmissionStatus.ERROR);
      setErrorMessage('傳送失敗，請檢查 API 設定或網路連線。');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 w-full max-w-lg mx-auto relative">
      
      {/* Settings Gear Icon */}
      <button 
        onClick={onOpenConfig}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        title="設定 API URL"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.93l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.02-.398-1.11-.94l-.149-.894c-.07-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.506-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.93l.15-.894z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      <h1 className="text-xl text-gray-700 font-medium text-center mb-8">維修紀錄</h1>
      
      <form onSubmit={handleSubmit}>
        <Input
          label="工案"
          name="project"
          value={formData.project}
          onChange={handleChange}
          required
          placeholder=""
        />

        <Textarea
          label="故障現況"
          name="faultStatus"
          value={formData.faultStatus}
          onChange={handleChange}
          placeholder=""
        />

        <Textarea
          label="處理過程"
          name="process"
          value={formData.process}
          onChange={handleChange}
          placeholder=""
        />

        <Textarea
          label="改善建議"
          name="suggestion"
          value={formData.suggestion}
          onChange={handleChange}
          placeholder=""
        />

        <div className="mt-8">
          <button
            type="submit"
            disabled={status === SubmissionStatus.LOADING}
            className={`w-full text-white font-bold py-3 px-4 rounded transition duration-200 ease-in-out focus:outline-none focus:shadow-outline ${
              status === SubmissionStatus.LOADING 
                ? 'bg-red-300 cursor-not-allowed' 
                : 'bg-[#FF6B6B] hover:bg-[#ff5252]'
            }`}
          >
            {status === SubmissionStatus.LOADING ? '傳送中...' : '送出'}
          </button>
        </div>

        {status === SubmissionStatus.SUCCESS && (
          <div className="mt-4 p-3 bg-green-100 text-green-700 text-center rounded">
            傳送成功！
          </div>
        )}

        {status === SubmissionStatus.ERROR && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 text-center rounded">
            {errorMessage || '發生錯誤'}
          </div>
        )}
      </form>
    </div>
  );
};