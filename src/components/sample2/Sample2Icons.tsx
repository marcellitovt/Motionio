import React from 'react';
import {
  Activity,
  AudioLines,
  BarChart3,
  Bot,
  Clapperboard,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileText,
  Film,
  Globe,
  HardDrive,
  Image as ImageIcon,
  Key,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Mic,
  Network,
  Play,
  Rocket,
  Search,
  Server,
  Share2,
  Shield,
  Sparkles,
  Terminal,
  Users,
  Video,
  Wand2,
  Workflow,
  Zap,
} from 'lucide-react';
import { FONTS } from '../../theme/fonts';

export const GitHubOctoCircle: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
    <circle cx="48" cy="48" r="46" fill="#111114" />
    <path
      d="M48 22C33.6 22 22 33.6 22 48C22 59.5 29.4 69.2 39.7 72.6C41 72.8 41.5 72 41.5 71.3C41.5 70.7 41.5 68.7 41.5 66.4C34.3 67.9 32.8 63.3 32.8 63.3C31.6 60.3 29.9 59.5 29.9 59.5C27.5 57.9 30.1 57.9 30.1 57.9C32.7 58.1 34.1 60.6 34.1 60.6C36.4 64.6 40.2 63.5 41.6 62.8C41.8 61.1 42.5 59.9 43.3 59.3C37.5 58.6 31.5 56.4 31.5 46.5C31.5 43.7 32.5 41.4 34.1 39.6C33.8 39 32.9 36.4 34.4 32.9C34.4 32.9 36.5 32.2 41.5 35.5C43.5 34.9 45.7 34.6 48 34.6C50.3 34.6 52.5 34.9 54.5 35.5C59.5 32.2 61.6 32.9 61.6 32.9C63.1 36.4 62.2 39 61.9 39.6C63.5 41.4 64.5 43.7 64.5 46.5C64.5 56.4 58.4 58.6 52.7 59.3C53.7 60.1 54.5 61.7 54.5 64.2C54.5 67.7 54.5 70.5 54.5 71.3C54.5 72 55 72.9 56.3 72.6C66.6 69.2 74 59.5 74 48C74 33.6 62.4 22 48 22Z"
      fill="#ffffff"
    />
  </svg>
);

export const renderNamedLucideIcon = (
  iconName: string | undefined,
  size: number,
  color: string,
  strokeWidth = 2.5
): React.ReactNode | null => {
  if (!iconName) return null;
  switch (iconName.toLowerCase()) {
    case 'activity':
      return <Activity size={size} color={color} strokeWidth={strokeWidth} />;
    case 'audio':
    case 'audio-lines':
      return <AudioLines size={size} color={color} strokeWidth={strokeWidth} />;
    case 'analytics':
    case 'bar-chart':
      return <BarChart3 size={size} color={color} strokeWidth={strokeWidth} />;
    case 'bot':
      return <Bot size={size} color={color} strokeWidth={strokeWidth} />;
    case 'clapperboard':
      return <Clapperboard size={size} color={color} strokeWidth={strokeWidth} />;
    case 'cloud':
      return <Cloud size={size} color={color} strokeWidth={strokeWidth} />;
    case 'code':
    case 'code2':
      return <Code2 size={size} color={color} strokeWidth={strokeWidth} />;
    case 'cpu':
      return <Cpu size={size} color={color} strokeWidth={strokeWidth} />;
    case 'database':
      return <Database size={size} color={color} strokeWidth={strokeWidth} />;
    case 'file':
    case 'file-text':
    case 'docs':
      return <FileText size={size} color={color} strokeWidth={strokeWidth} />;
    case 'film':
      return <Film size={size} color={color} strokeWidth={strokeWidth} />;
    case 'globe':
      return <Globe size={size} color={color} strokeWidth={strokeWidth} />;
    case 'drive':
    case 'hard-drive':
      return <HardDrive size={size} color={color} strokeWidth={strokeWidth} />;
    case 'image':
      return <ImageIcon size={size} color={color} strokeWidth={strokeWidth} />;
    case 'key':
      return <Key size={size} color={color} strokeWidth={strokeWidth} />;
    case 'layers':
      return <Layers size={size} color={color} strokeWidth={strokeWidth} />;
    case 'lock':
      return <Lock size={size} color={color} strokeWidth={strokeWidth} />;
    case 'mail':
      return <Mail size={size} color={color} strokeWidth={strokeWidth} />;
    case 'message':
    case 'chat':
      return <MessageSquare size={size} color={color} strokeWidth={strokeWidth} />;
    case 'mic':
      return <Mic size={size} color={color} strokeWidth={strokeWidth} />;
    case 'network':
      return <Network size={size} color={color} strokeWidth={strokeWidth} />;
    case 'play':
      return <Play size={size} color={color} fill={color} />;
    case 'rocket':
      return <Rocket size={size} color={color} strokeWidth={strokeWidth} />;
    case 'search':
      return <Search size={size} color={color} strokeWidth={strokeWidth} />;
    case 'server':
      return <Server size={size} color={color} strokeWidth={strokeWidth} />;
    case 'share':
      return <Share2 size={size} color={color} strokeWidth={strokeWidth} />;
    case 'shield':
      return <Shield size={size} color={color} strokeWidth={strokeWidth} />;
    case 'sparkles':
      return <Sparkles size={size} color={color} strokeWidth={strokeWidth} />;
    case 'terminal':
      return <Terminal size={size} color={color} strokeWidth={strokeWidth} />;
    case 'users':
      return <Users size={size} color={color} strokeWidth={strokeWidth} />;
    case 'video':
      return <Video size={size} color={color} strokeWidth={strokeWidth} />;
    case 'wand':
      return <Wand2 size={size} color={color} strokeWidth={strokeWidth} />;
    case 'workflow':
      return <Workflow size={size} color={color} strokeWidth={strokeWidth} />;
    case 'zap':
      return <Zap size={size} color={color} strokeWidth={strokeWidth} />;
    default:
      return null;
  }
};

export const PaidToolGlyph: React.FC<{
  index: number;
  size?: number;
  iconName?: string;
  accent?: string;
}> = ({ index, size = 64, iconName, accent }) => {
  const customIcon = renderNamedLucideIcon(iconName, size, accent ?? '#141418', 2.5);
  if (customIcon) return <>{customIcon}</>;

  switch (index) {
    case 1:
      return <ImageIcon size={size} color="#0284c7" strokeWidth={2.5} />;
    case 2:
      return <Video size={size} color="#d97706" strokeWidth={2.5} />;
    case 3:
      return <AudioLines size={size} color="#7c3aed" strokeWidth={2.8} />;
    case 4:
      return <Code2 size={size} color="#ea580c" strokeWidth={2.6} />;
    case 5:
      return <MessageSquare size={size} color="#16a34a" strokeWidth={2.5} />;
    case 6:
      return <Users size={size} color="#4f46e5" strokeWidth={2.5} />;
    case 7:
      return (
        <div
          style={{
            width: size + 8,
            height: size + 8,
            borderRadius: 16,
            backgroundColor: '#1e1b4b',
            color: '#c4b5fd',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.sans,
            fontSize: Math.round(size * 0.56),
            fontWeight: 800,
          }}
        >
          Ae
        </div>
      );
    case 8:
      return <Film size={size} color="#0891b2" strokeWidth={2.5} />;
    case 9:
    default:
      return <Wand2 size={size} color="#e11d48" strokeWidth={2.5} />;
  }
};

export const OssToolGlyph: React.FC<{
  index: number;
  accent: string;
  size?: number;
  iconName?: string;
}> = ({ index, accent, size = 68, iconName }) => {
  const boxStyle: React.CSSProperties = {
    width: size + 36,
    height: size + 36,
    borderRadius: 24,
    backgroundColor: '#141418',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const renderInner = () => {
    const customIcon = renderNamedLucideIcon(iconName, size, accent, 2.5);
    if (customIcon) return customIcon;

    switch (index) {
      case 1:
        return <Network size={size} color="#4ade80" strokeWidth={2.5} />;
      case 2:
        return <Clapperboard size={size} color="#fb923c" strokeWidth={2.5} />;
      case 3:
        return <AudioLines size={size} color="#f472b6" strokeWidth={3} />;
      case 4:
        return <Terminal size={size} color="#ff4f28" strokeWidth={2.8} />;
      case 5:
        return <Cpu size={size} color="#ffffff" strokeWidth={2.5} />;
      case 6:
        return <Bot size={size} color="#60a5fa" strokeWidth={2.5} />;
      case 7:
        return <Play size={size} color="#38bdf8" fill="#38bdf8" />;
      case 8:
        return <Mic size={size} color="#22d3ee" strokeWidth={2.6} />;
      case 9:
      default:
        return <Workflow size={size} color={accent} strokeWidth={2.6} />;
    }
  };

  return <div style={boxStyle}>{renderInner()}</div>;
};
