import Image from 'next/image';
import styles from './ToolCarousel.module.css';

const toolGroups = [
  {
    title: 'Design, video, and web development',
    tools: [
      ['canva', 'Canva'],
      ['figma', 'Figma'],
      ['photoshop', 'Adobe Photoshop'],
      ['illustrator', 'Adobe Illustrator'],
      ['premiere-pro', 'Adobe Premiere Pro'],
      ['after-effects', 'Adobe After Effects'],
      ['capcut', 'CapCut'],
      ['davinci-resolve', 'DaVinci Resolve'],
      ['wordpress', 'WordPress'],
      ['webflow', 'Webflow'],
      ['nextjs', 'Next.js'],
      ['react', 'React'],
      ['firebase', 'Firebase'],
    ],
  },
  {
    title: 'Marketing, automation, and business operations',
    tools: [
      ['highlevel', 'HighLevel'],
      ['hubspot', 'HubSpot'],
      ['zapier', 'Zapier'],
      ['make', 'Make'],
      ['n8n', 'n8n'],
      ['mailchimp', 'Mailchimp'],
      ['google-analytics', 'Google Analytics'],
      ['meta', 'Meta Business Suite'],
      ['quickbooks', 'QuickBooks'],
      ['xero', 'Xero'],
      ['excel', 'Microsoft Excel'],
      ['google-sheets', 'Google Sheets'],
      ['notion', 'Notion'],
      ['trello', 'Trello'],
    ],
  },
];

export default function ToolCarousel() {
  return (
    <section id="tools" className={styles.section} aria-labelledby="tools-heading">
      <div className="container">
        <h2 id="tools-heading" className={styles.heading}>
          Tools across <span className="text-gradient">our services.</span>
        </h2>

        <div className={styles.viewport}>
          {toolGroups.map(({ title, tools }) => (
            <div className={styles.track} key={title}>
              {[false, true].map(repeated => (
                <ul
                  key={String(repeated)}
                  className={styles.row}
                  role="list"
                  aria-label={repeated ? undefined : title}
                  aria-hidden={repeated || undefined}
                >
                  {tools.map(([slug, name]) => (
                    <li className={styles.tool} key={slug}>
                      <Image
                        className={styles.logo}
                        src={`/tool-logos/${slug}.png`}
                        width={50}
                        height={50}
                        alt=""
                        unoptimized
                      />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
