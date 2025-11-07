import React, { useState } from 'react';
import { BusinessData } from '../types';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface MultiStepFormProps {
    onSubmit: (formData: BusinessData) => void;
}

const MultiStepForm: React.FC<MultiStepFormProps> = ({ onSubmit }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<BusinessData>({
        industry: '',
        size: '1-10 employees',
        goals: '',
        tools: '',
        painPoints: '',
        budget: 'Under ₹1,00,000',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const isStep1Valid = formData.industry.trim() !== '';
    const isStep2Valid = formData.goals.trim() !== '' && formData.tools.trim() !== '';
    const isStep3Valid = formData.painPoints.trim() !== '';

    const canGoNext = () => {
        if (step === 1) return isStep1Valid;
        if (step === 2) return isStep2Valid;
        return true; // on step 3, next is submit
    }

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <>
                        <h2 className="text-2xl font-bold mb-6 text-center">About Your Business</h2>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="industry" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Industry</label>
                                <input type="text" name="industry" id="industry" value={formData.industry} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm" placeholder="e.g., E-commerce, SaaS, Healthcare" required />
                            </div>
                            <div>
                                <label htmlFor="size" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Business Size</label>
                                <select name="size" id="size" value={formData.size} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md">
                                    <option>1-10 employees</option>
                                    <option>11-50 employees</option>
                                    <option>51-200 employees</option>
                                    <option>201-500 employees</option>
                                    <option>500+ employees</option>
                                </select>
                            </div>
                        </div>
                    </>
                );
            case 2:
                return (
                    <>
                        <h2 className="text-2xl font-bold mb-6 text-center">Goals & Tools</h2>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="goals" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Primary Goals</label>
                                <textarea name="goals" id="goals" value={formData.goals} onChange={handleChange} rows={3} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm" placeholder="e.g., Increase online sales by 20%, automate customer support" required></textarea>
                            </div>
                            <div>
                                <label htmlFor="tools" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Current Tools & Processes</label>
                                <textarea name="tools" id="tools" value={formData.tools} onChange={handleChange} rows={3} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm" placeholder="e.g., Google Sheets for CRM, manual invoicing" required></textarea>
                            </div>
                        </div>
                    </>
                );
            case 3:
                return (
                    <>
                        <h2 className="text-2xl font-bold mb-6 text-center">Challenges & Budget</h2>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="painPoints" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Pain Points & Challenges</label>
                                <textarea name="painPoints" id="painPoints" value={formData.painPoints} onChange={handleChange} rows={3} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm" placeholder="e.g., Difficulty tracking leads, inefficient team collaboration" required></textarea>
                            </div>
                            <div>
                                <label htmlFor="budget" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Annual Budget (INR)</label>
                                <select name="budget" id="budget" value={formData.budget} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md">
                                    <option>Under ₹1,00,000</option>
                                    <option>₹1,00,000 - ₹5,00,000</option>
                                    <option>₹5,00,000 - ₹20,00,000</option>
                                    <option>₹20,00,000 - ₹1,00,00,000</option>
                                    <option>₹1,00,00,000+</option>
                                </select>
                            </div>
                        </div>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
            <div className="mb-8">
                <div className="relative pt-1">
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-cyan-200">
                        <div style={{ width: `${(step / 3) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-cyan-500 transition-all duration-500"></div>
                    </div>
                </div>
                <p className="text-center text-sm text-slate-600 dark:text-slate-400">Step {step} of 3</p>
            </div>

            <form onSubmit={handleSubmit}>
                {renderStep()}
                <div className="mt-8 flex justify-between">
                    <button
                        type="button"
                        onClick={prevStep}
                        disabled={step === 1}
                        className="flex items-center px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronLeftIcon className="h-5 w-5 mr-1" />
                        Back
                    </button>
                    {step < 3 ? (
                        <button
                            type="button"
                            onClick={nextStep}
                            disabled={!canGoNext()}
                            className="flex items-center px-4 py-2 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Next
                            <ChevronRightIcon className="h-5 w-5 ml-1" />
                        </button>
                    ) : (
                        <button
                            type="submit"
                            disabled={!isStep3Valid}
                            className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Generate Report
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default MultiStepForm;
