import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: IconDefinition;
  hasSubmenu?: boolean;
  active?: boolean;
}

export interface SummaryStat {
  id: string;
  label: string;
  value: string;
  icon: IconDefinition;
  iconBgClass: string;
}

export interface NoticeItem {
  id: string;
  date: string;
  title: string;
  author: string;
  timeAgo: string;
  badgeBgClass: string;
  dotBgClass: string;
}

export interface TrafficSource {
  id: string;
  label: string;
  count: string;
  percentage: number;
  dotColorClass: string;
  badgeBgClass: string;
}

export interface SocialCardItem {
  id: string;
  platform: string;
  label: string;
  count: string;
  bgHex: string;
  icon: IconDefinition;
  url: string;
}
