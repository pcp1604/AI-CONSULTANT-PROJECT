import React, { useState } from 'react';
import Header from './components/Header';
import MultiStepForm from './components/MultiStepForm';
import Dashboard from './components/Dashboard';
import Spinner from './components/Spinner';
import { BusinessData, BusinessStackReport } from './types';
import { generateBusinessReport } from './services/geminiService';
import { InputIcon } from './components/icons/InputIcon';
import { AiIcon } from './components/icons/AiIcon';
import { ReportIcon } from './components/icons/ReportIcon';


function App() {
    const [report, setReport] = useState<BusinessStackReport | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formStarted, setFormStarted] = useState(false);


    const handleSubmit = async (formData: BusinessData) => {
        setIsLoading(true);
        setError(null);
        setReport(null);
        try {
            const generatedReport = await generateBusinessReport(formData);
            setReport(generatedReport);
        } catch (err) {
            setError('Failed to generate the report. Please check your API key and try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleReturnToHome = () => {
        setReport(null);
        setError(null);
        setIsLoading(false);
        setFormStarted(false);
    };
    
    const handleStartNewReport = () => {
        setReport(null);
        setError(null);
        setIsLoading(false);
        setFormStarted(true);
    };
    
    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center text-center h-96">
                    <Spinner />
                    <h2 className="text-2xl font-semibold mt-6">Generating Your Report...</h2>
                    <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-md">
                        Our AI is analyzing your business needs. This might take a moment.
                    </p>
                </div>
            );
        }
        if (error) {
            return (
                <div className="flex flex-col items-center justify-center text-center h-96 max-w-2xl mx-auto">
                    <h2 className="text-2xl font-bold text-red-500 mb-4">An Error Occurred</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">{error}</p>
                    <button
                        onClick={handleReturnToHome}
                        className="px-6 py-2 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            );
        }
        if (report) {
            return <Dashboard report={report} onReturnToHome={handleReturnToHome} onStartNewReport={handleStartNewReport} />;
        }
        if (formStarted) {
            return <MultiStepForm onSubmit={handleSubmit} />;
        }
        return (
             <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                    Unlock Your Business's Potential with AI
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                    Get a personalized, data-driven "Business Stack Report" from Manthan Labs to accelerate your growth.
                </p>
                <div className="grid md:grid-cols-3 gap-8 mb-12 text-left">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center text-cyan-500 mb-3">
                            <InputIcon className="h-7 w-7 mr-3" />
                            <h3 className="font-bold text-lg">1. Provide Input</h3>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Answer a few simple questions about your business, goals, and challenges.</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center text-cyan-500 mb-3">
                            <AiIcon className="h-7 w-7 mr-3" />
                            <h3 className="font-bold text-lg">2. AI Analysis</h3>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Our powerful AI consultant analyzes your data to find the best strategies.</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
                         <div className="flex items-center text-cyan-500 mb-3">
                            <ReportIcon className="h-7 w-7 mr-3" />
                            <h3 className="font-bold text-lg">3. Get Report</h3>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Receive a comprehensive report with actionable recommendations.</p>
                    </div>
                </div>
                <button
                    onClick={() => setFormStarted(true)}
                    className="px-8 py-3 bg-cyan-600 text-white font-bold text-lg rounded-lg hover:bg-cyan-700 transition-transform transform hover:scale-105"
                >
                    Get Started Now
                </button>
            </div>
        );
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 min-h-screen font-sans">
            <Header />
            <main className="container mx-auto px-4 md:px-8 py-8 md:py-12">
                {renderContent()}
            </main>
        </div>
    );
}

export default App;