import React, { useRef } from 'react';
import { BusinessStackReport } from '../types';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { SoftwareIcon } from './icons/SoftwareIcon';
import { TechStackIcon } from './icons/TechStackIcon';
import { TeamIcon } from './icons/TeamIcon';
import { VendorIcon } from './icons/VendorIcon';
import { CostIcon } from './icons/CostIcon';
import { RoadmapIcon } from './icons/RoadmapIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface DashboardProps {
    report: BusinessStackReport;
    onReturnToHome: () => void;
    onStartNewReport: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ report, onReturnToHome, onStartNewReport }) => {
    const reportContentRef = useRef<HTMLDivElement>(null);

    const formatReportAsTxt = (reportData: BusinessStackReport): string => {
        let content = "Manthan Labs Business Stack Report\n";
        content += "==================================\n\n";

        content += "Executive Summary\n";
        content += "-----------------\n";
        content += `${reportData.executiveSummary}\n\n`;

        content += "Recommended Software Tools\n";
        content += "--------------------------\n";
        reportData.softwareTools.forEach(tool => {
            content += `- Name: ${tool.name} (${tool.category})\n`;
            content += `  Description: ${tool.description}\n`;
            content += `  Estimated Cost: ${tool.cost}\n\n`;
        });

        content += "Recommended Tech Stack\n";
        content += "----------------------\n";
        reportData.techStack.forEach(item => {
            content += `- Name: ${item.name} (${item.layer})\n`;
            content += `  Description: ${item.description}\n`;
            content += `  Estimated Cost: ${item.cost}\n\n`;
        });

        content += "Key Team Roles to Hire\n";
        content += "----------------------\n";
        reportData.teamRoles.forEach(role => {
            content += `- Role: ${role.role}\n`;
            content += `  Description: ${role.description}\n`;
            content += `  Estimated Salary: ${role.estimatedSalary}\n\n`;
        });

        content += "Vendor & Service Recommendations\n";
        content += "--------------------------------\n";
        reportData.vendorOptions.forEach(vendor => {
            content += `- Service: ${vendor.service} - ${vendor.vendorName}\n`;
            content += `  Description: ${vendor.description}\n`;
            content += `  Estimated Cost: ${vendor.cost}\n\n`;
        });
        
        content += "Cost Breakdown\n";
        content += "--------------\n";
        content += `Monthly Estimate: ${reportData.costBreakdown.monthlyEstimate}\n`;
        content += `One-Time Estimate: ${reportData.costBreakdown.oneTimeEstimate}\n`;
        content += `Notes: ${reportData.costBreakdown.notes}\n\n`;

        content += "Implementation Roadmap\n";
        content += "----------------------\n";
        reportData.roadmap.forEach(phase => {
            content += `- Phase: ${phase.phase} (${phase.duration})\n`;
            phase.milestones.forEach(milestone => {
                content += `  * ${milestone}\n`;
            });
            content += `\n`;
        });

        return content;
    };


    const handleExportTxt = () => {
        try {
            const textContent = formatReportAsTxt(report);
            const blob = new Blob([textContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'ManthanLabs-Report.txt';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error exporting TXT:", error);
            alert("Sorry, there was an error exporting the report.");
        }
    };
    
    const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg mb-8">
            <div className="flex items-center mb-4">
                <div className="p-2 bg-cyan-100 dark:bg-cyan-900 rounded-full mr-4 text-cyan-600 dark:text-cyan-400">
                    {icon}
                </div>
                <h2 className="text-2xl font-bold">{title}</h2>
            </div>
            {children}
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto">
            <div ref={reportContentRef}>
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold mb-2">Your Business Stack Report</h1>
                    <p className="text-slate-600 dark:text-slate-400">Actionable recommendations to scale your business.</p>
                </div>

                <Section title="Executive Summary" icon={<BriefcaseIcon className="h-6 w-6" />}>
                    <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{report.executiveSummary}</p>
                </Section>

                <Section title="Recommended Software Tools" icon={<SoftwareIcon className="h-6 w-6" />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {report.softwareTools.map(tool => (
                            <div key={tool.name} className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg border border-slate-200 dark:border-slate-600">
                                <h3 className="font-bold text-lg">{tool.name} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">({tool.category})</span></h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 my-2">{tool.description}</p>
                                <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">{tool.cost}</p>
                            </div>
                        ))}
                    </div>
                </Section>
                
                <Section title="Recommended Tech Stack" icon={<TechStackIcon className="h-6 w-6" />}>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {report.techStack.map(item => (
                            <div key={item.name} className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg border border-slate-200 dark:border-slate-600">
                                <h3 className="font-bold text-lg">{item.name} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">({item.layer})</span></h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 my-2">{item.description}</p>
                                <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">{item.cost}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section title="Key Team Roles to Hire" icon={<TeamIcon className="h-6 w-6" />}>
                     <div className="space-y-4">
                        {report.teamRoles.map(role => (
                            <div key={role.role} className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg border border-slate-200 dark:border-slate-600">
                                <h3 className="font-bold text-lg">{role.role}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 my-2">{role.description}</p>
                                <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">Salary: {role.estimatedSalary}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section title="Vendor & Service Recommendations" icon={<VendorIcon className="h-6 w-6" />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {report.vendorOptions.map(vendor => (
                            <div key={vendor.vendorName} className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg border border-slate-200 dark:border-slate-600">
                                <h3 className="font-bold text-lg">{vendor.service} - <span className="font-normal">{vendor.vendorName}</span></h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 my-2">{vendor.description}</p>
                                <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">{vendor.cost}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <Section title="Cost Breakdown" icon={<CostIcon className="h-6 w-6" />}>
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold text-lg">Monthly Estimate</h3>
                                <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{report.costBreakdown.monthlyEstimate}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">One-Time Estimate</h3>
                                <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{report.costBreakdown.oneTimeEstimate}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Notes</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300">{report.costBreakdown.notes}</p>
                            </div>
                        </div>
                    </Section>
                    <Section title="Implementation Roadmap" icon={<RoadmapIcon className="h-6 w-6" />}>
                        <div className="relative border-l-2 border-cyan-500 pl-6 space-y-8">
                            {report.roadmap.map((phase, index) => (
                                 <div key={index} className="relative">
                                    <div className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-cyan-500 border-4 border-white dark:border-slate-800"></div>
                                    <p className="font-bold text-lg">{phase.phase} <span className="font-normal text-sm text-slate-500 dark:text-slate-400">({phase.duration})</span></p>
                                    <ul className="list-disc pl-5 mt-2 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                                        {phase.milestones.map((milestone, i) => <li key={i}>{milestone}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </Section>
                </div>
            </div>

            <div className="text-center mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
                <button
                    onClick={handleExportTxt}
                    className="flex items-center justify-center w-full sm:w-auto px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors"
                >
                    <DownloadIcon className="h-5 w-5 mr-2" />
                    Export TXT Report
                </button>
                <button
                    onClick={onStartNewReport}
                    className="w-full sm:w-auto px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-700 transition-colors"
                >
                    Generate Another Report
                </button>
                 <button
                    onClick={onReturnToHome}
                    className="w-full sm:w-auto px-8 py-3 bg-slate-600 text-white font-bold rounded-lg hover:bg-slate-700 transition-colors"
                >
                    Return to Home
                </button>
            </div>
        </div>
    );
};

export default Dashboard;