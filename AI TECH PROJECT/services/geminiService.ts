import { GoogleGenAI, Type } from "@google/genai";
import { BusinessData, BusinessStackReport } from '../types';

const reportSchema = {
    type: Type.OBJECT,
    properties: {
        executiveSummary: { type: Type.STRING, description: "A brief, high-level overview of the strategic recommendations for the business." },
        softwareTools: {
            type: Type.ARRAY,
            description: "Recommended software tools.",
            items: {
                type: Type.OBJECT,
                properties: {
                    category: { type: Type.STRING, description: "e.g., CRM, HR, Design, Analytics" },
                    name: { type: Type.STRING, description: "Name of the tool, e.g., HubSpot, Figma" },
                    description: { type: Type.STRING, description: "Why this tool is recommended for this specific business." },
                    cost: { type: Type.STRING, description: "Estimated cost, e.g., '₹4,000/user/month' or 'Free Tier available'" },
                },
                required: ["category", "name", "description", "cost"],
            },
        },
        techStack: {
            type: Type.ARRAY,
            description: "Recommended technology stack.",
            items: {
                type: Type.OBJECT,
                properties: {
                    layer: { type: Type.STRING, description: "e.g., Frontend, Backend, Database, Hosting" },
                    name: { type: Type.STRING, description: "Name of the technology, e.g., React, Node.js, PostgreSQL, AWS" },
                    description: { type: Type.STRING, description: "Justification for this technology choice." },
                    cost: { type: Type.STRING, description: "Estimated cost, e.g., 'Pay-as-you-go' or 'Free for development'" },
                },
                required: ["layer", "name", "description", "cost"],
            },
        },
        teamRoles: {
            type: Type.ARRAY,
            description: "Key roles to hire.",
            items: {
                type: Type.OBJECT,
                properties: {
                    role: { type: Type.STRING, description: "Job title, e.g., 'Lead Software Engineer'" },
                    description: { type: Type.STRING, description: "Key responsibilities and why this role is crucial now." },
                    estimatedSalary: { type: Type.STRING, description: "Estimated salary range for the role, e.g., '₹15,00,000 - ₹20,00,000 LPA INR'" },
                },
                required: ["role", "description", "estimatedSalary"],
            },
        },
        vendorOptions: {
            type: Type.ARRAY,
            description: "Recommended services or agencies.",
            items: {
                type: Type.OBJECT,
                properties: {
                    service: { type: Type.STRING, description: "e.g., Legal Services, Branding Agency, Accounting" },
                    vendorName: { type: Type.STRING, description: "Example vendor or type of vendor to look for." },
                    description: { type: Type.STRING, description: "What to look for in this type of vendor." },
                    cost: { type: Type.STRING, description: "Estimated cost, e.g., '₹4,00,000+ project-based' or '₹40,000/month retainer'" },
                },
                required: ["service", "vendorName", "description", "cost"],
            },
        },
        costBreakdown: {
            type: Type.OBJECT,
            description: "An overall summary of estimated costs.",
            properties: {
                monthlyEstimate: { type: Type.STRING, description: "Aggregated estimated monthly recurring cost in INR." },
                oneTimeEstimate: { type: Type.STRING, description: "Aggregated estimated one-time setup costs in INR." },
                notes: { type: Type.STRING, description: "Important notes or assumptions about the cost estimates." },
            },
             required: ["monthlyEstimate", "oneTimeEstimate", "notes"],
        },
        roadmap: {
            type: Type.ARRAY,
            description: "A strategic roadmap with phased milestones.",
            items: {
                type: Type.OBJECT,
                properties: {
                    phase: { type: Type.STRING, description: "e.g., 'Phase 1: Foundation & MVP'" },
                    duration: { type: Type.STRING, description: "e.g., 'Months 1-3'" },
                    milestones: { 
                        type: Type.ARRAY,
                        description: "List of key milestones for this phase.",
                        items: { type: Type.STRING }
                    },
                },
                required: ["phase", "duration", "milestones"],
            },
        },
    },
    required: ["executiveSummary", "softwareTools", "techStack", "teamRoles", "vendorOptions", "costBreakdown", "roadmap"],
};

export const generateBusinessReport = async (formData: BusinessData): Promise<BusinessStackReport> => {
    const prompt = `
        You are an expert business consultant from ManthanLabs. A user has provided the following details about their business:

        - **Industry:** ${formData.industry}
        - **Business Size:** ${formData.size}
        - **Primary Goals:** ${formData.goals}
        - **Current Tools & Processes:** ${formData.tools}
        - **Pain Points & Challenges:** ${formData.painPoints}
        - **Annual Budget (INR):** ${formData.budget}

        Based on this information, generate a comprehensive and actionable "Business Stack Report". Your recommendations should be practical, tailored to the user's specific context, and well-justified. All cost estimates must be provided in Indian Rupees (INR) using the '₹' symbol.
        
        **Crucially, for software, tech stack, and vendor recommendations, you must consider the user's budget of ${formData.budget}.** If you recommend a premium tool (like HubSpot or Salesforce), you MUST also suggest a more budget-friendly alternative (like Zoho CRM, an open-source option, or a local vendor) and briefly explain the trade-offs. Frame these suggestions clearly within the description fields, for example: "For a premium option, consider X. However, given your budget, a more suitable alternative would be Y because...". This is a mandatory requirement.

        Your output MUST be a single JSON object that strictly adheres to the provided schema. Do not include any markdown formatting or explanatory text outside of the JSON object.
    `;

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: reportSchema,
                temperature: 0.5,
            }
        });

        const jsonText = response.text.trim();
        const reportData = JSON.parse(jsonText) as BusinessStackReport;
        return reportData;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate report from AI service.");
    }
};