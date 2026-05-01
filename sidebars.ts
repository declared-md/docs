import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'getting started',
      collapsed: false,
      items: [
        'getting-started/installation',
        'getting-started/your-first-whoami',
        'getting-started/publishing',
      ],
    },
    {
      type: 'category',
      label: 'specification',
      items: [
        'spec/overview',
        'spec/shared-rules',
        'spec/whoami',
        'spec/whois',
        'spec/whatis',
        'spec/changelog',
      ],
    },
    {
      type: 'category',
      label: 'cli',
      items: [
        'cli/overview',
        'cli/init',
        'cli/validate',
        'cli/preview',
      ],
    },
    {
      type: 'category',
      label: 'architecture',
      items: [
        'architecture/overview',
        'architecture/indexer',
        'architecture/directory',
        'architecture/data-flow',
      ],
    },
    'faq',
    'contributing',
  ],
};

export default sidebars;
