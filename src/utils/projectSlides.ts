import { Project } from '../types';

export interface ProjectSlideItem {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  type?: 'image' | 'video';
  video?: string;
}

export const getProjectSlideImages = (project: Project): ProjectSlideItem[] => {
  switch (project.id) {
    case '01': // 奇遇小光 (儿童智能陪伴灯)
      return [
        { title: '设计细节与场景', subtitle: 'Details & Context', image: '/儿童夜灯 (2).jpg', alt: '儿童夜灯 02' },
        { title: '人机工学与握持', subtitle: 'Ergonomics & Scale', image: '/儿童夜灯 (3).jpg', alt: '儿童夜灯 03' },
        { title: '结构爆炸图与模组', subtitle: 'Exploded View & Structure', image: '/儿童夜灯 (4).jpg', alt: '儿童夜灯 04' },
        { title: 'CMF工艺与色彩矩阵', subtitle: 'CMF & Color Variations', image: '/儿童夜灯 (5).jpg', alt: '儿童夜灯 05' },
        { title: '交互体验与灯光模式', subtitle: 'Interaction & Lighting Modes', image: '/儿童夜灯 (6).jpg', alt: '儿童夜灯 06' },
        { title: '全景展示与作品排版', subtitle: 'Comprehensive Showcase', image: '/儿童夜灯 (7).jpg', alt: '儿童夜灯 07' },
      ];

    case '02': // 智行共融 (共享电动车)
      return [
        { title: '概念定义与设计背景', subtitle: 'Concept & Context', image: '/共享电动车 (2).jpg', alt: '共享电动车 02' },
        { title: '人机工程与骑行姿态', subtitle: 'Ergonomics & Riding Triangle', image: '/共享电动车 (3).jpg', alt: '共享电动车 03' },
        { title: '车身结构与爆炸分解', subtitle: 'Chassis & Exploded Structure', image: '/共享电动车 (4).jpg', alt: '共享电动车 04' },
        { title: '智能中控与交互系统', subtitle: 'Smart IoT & Digital Dashboard', image: '/共享电动车 (5).jpg', alt: '共享电动车 05' },
        { title: '换电模组与头盔锁扣', subtitle: 'Battery Swap & Helmet Lock', image: '/共享电动车 (6).jpg', alt: '共享电动车 06' },
        { title: 'CMF工艺与色彩方案', subtitle: 'CMF & Color Schemes', image: '/共享电动车 (7).jpg', alt: '共享电动车 07' },
        { title: '场景效果与夜间骑行', subtitle: 'Context Rendering & Night View', image: '/共享电动车 (8).jpg', alt: '共享电动车 08' },
        { title: '综合排版展示', subtitle: 'Comprehensive Presentation', image: '/共享电动车 (9).jpg', alt: '共享电动车 09' },
      ];

    case '03': // 未来微宿
      return [
        { title: '作品排版图', subtitle: 'Portfolio Sheet', image: '/12-2.jpg', alt: '12-2' },
      ];

    case '04': // 口袋伙伴 (手表界面设计)
      return [
        {
          title: '手表交互动态演示',
          subtitle: 'Interactive Motion Showcase',
          image: '/1.png',
          alt: '口袋伙伴手表交互动态演示',
          type: 'video',
          video: '/口袋伙伴.mp4',
        },
      ];

    case '05': // 又见毗卢
      return [
        { title: '总效果图', subtitle: 'Overall Perspective', image: '/05-4.jpg', alt: '05-4' },
      ];

    case '06': // 光语童匣 (奇遇小光包装与广告视觉)
      return [
        { title: '包装结构与视觉系统', subtitle: 'Packaging Structure & Visual System', image: '/奇遇小光包装-1.jpg', alt: '奇遇小光包装-1' },
        { title: '商业广告与宣传海报', subtitle: 'Commercial Advertising & Visuals', image: '/奇遇小光广告.jpg', alt: '奇遇小光广告' },
      ];

    case '07': // 瞬时华彩
      return [
        { title: '作品排版图 1', subtitle: 'Portfolio Sheet 1', image: '/07-2.jpg', alt: '07-2' },
        { title: '作品排版图 2', subtitle: 'Portfolio Sheet 2', image: '/7-3.jpg', alt: '7-3' },
      ];

    case '08': // 心相山水
      return [
        { title: '手绘作品', subtitle: 'Art Practice', image: '/08-2.jpg', alt: '08-2' },
      ];

    default:
      return [
        { title: '作品图片', subtitle: 'Project Image', image: project.image, alt: project.title },
      ];
  }
};
