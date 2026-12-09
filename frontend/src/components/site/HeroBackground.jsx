export const HeroBackground = () => (
  <svg className="so-hero-bg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <filter id="soSoft" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2" />
      </filter>
    </defs>
    <g filter="url(#soSoft)">
      <path
        d="M1420 96C1180 72 975 140 948 262C934 330 968 396 1046 430C1004 372 1002 306 1034 254C1090 168 1240 118 1420 112Z"
        fill="#e6f1e6"
      />
      <path d="M0 468C58 520 70 716 0 772Z" fill="#e3efe2" />
      <path
        d="M1920 548C1800 604 1742 764 1768 904C1780 966 1808 1004 1846 1034L1884 1034C1822 952 1820 768 1920 650Z"
        fill="#e5f1e6"
      />
      <path d="M420 1080C800 1020 1150 990 1500 1000C1700 1006 1850 1040 1920 1062L1920 1080Z" fill="#f1f7f1" />
    </g>
  </svg>
);
