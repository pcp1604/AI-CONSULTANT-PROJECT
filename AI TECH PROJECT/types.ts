
export interface BusinessData {
    industry: string;
    size: string;
    goals: string;
    tools: string;
    painPoints: string;
    budget: string;
}

export interface SoftwareTool {
    category: string;
    name: string;
    description: string;
    cost: string;
}

export interface TechStackItem {
    layer: string;
    name: string;
    description: string;
    cost: string;
}

export interface TeamRole {
    role: string;
    description: string;
    estimatedSalary: string;
}

export interface VendorOption {
    service: string;
    vendorName: string;
    description: string;
    cost: string;
}

export interface CostBreakdown {
    monthlyEstimate: string;
    oneTimeEstimate: string;
    notes: string;
}

export interface RoadmapPhase {
    phase: string;
    duration: string;
    milestones: string[];
}

export interface BusinessStackReport {
    executiveSummary: string;
    softwareTools: SoftwareTool[];
    techStack: TechStackItem[];
    teamRoles: TeamRole[];
    vendorOptions: VendorOption[];
    costBreakdown: CostBreakdown;
    roadmap: RoadmapPhase[];
}
