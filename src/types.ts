export type Category = 'All' | 'ProductDesign' | 'GraphicDesign' | 'OtherWorks';

export interface ProjectDetail {
  overview: string;
  enOverview?: string;
  analysis: string[]; // 场地分析、多维分析等
  strategies: string[]; // 设计生发策略
  indicators: { label: string; value: string }[]; // 经济技术与设计指标
  nodes?: string[]; // 节点说明
  sections?: { label: string; desc: string }[]; // 剖面/平面/立面说明
}

export interface Project {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  category: 'ProductDesign' | 'GraphicDesign' | 'OtherWorks';
  location: string;
  englishLocation?: string;
  description: string;
  englishDescription?: string;
  image: string;
  year: string;
  tags: string[];
  details: ProjectDetail;
}

export interface EducationItem {
  degree: string;
  school: string;
  major: string;
  courses: { name: string; score?: number }[];
}

export interface AwardItem {
  year: string;
  title: string;
}

export interface SkillItem {
  name: string;
  level: number; // percentage 0-100
}

export interface InterestItem {
  icon: string;
  name: string;
  englishName: string;
}
