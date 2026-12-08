import {
  Code2,
  Globe,
  LayoutGrid,
  Smartphone,
  Cloud,
  Database,
  Workflow,
  PenTool,
  TrendingUp,
  Share2,
  ThumbsUp,
  type LucideIcon,
} from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'

type IconComponent = LucideIcon | typeof InstagramIcon

export const iconMap: Record<string, IconComponent> = {
  Code2,
  Globe,
  LayoutGrid,
  Smartphone,
  Cloud,
  Database,
  Workflow,
  PenTool,
  TrendingUp,
  Share2,
  Instagram: InstagramIcon,
  ThumbsUp,
}
