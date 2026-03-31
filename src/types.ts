export interface LandRecord {
  surveyNumber: string;
  village: string;
  district: string;
  state: string;
  ownerName: string;
  area: string;
  landType: string;
  encumbranceStatus: 'Clear' | 'Pending' | 'Disputed';
  ownershipLineage: OwnershipHistory[];
}

export interface OwnershipHistory {
  year: number;
  owner: string;
  transferType: string;
}

export interface CourtCase {
  caseNumber: string;
  court: string;
  status: 'Ongoing' | 'Resolved' | 'Appealed';
  parties: string;
  summary: string;
  year: number;
}

export interface RiskAnalysis {
  overallScore: number; // 0-100
  litigationProbability: number;
  factors: {
    label: string;
    score: number;
    description: string;
  }[];
  recommendation: string;
}

export interface SearchResult {
  landRecord: LandRecord;
  courtCases: CourtCase[];
  riskAnalysis: RiskAnalysis;
}
