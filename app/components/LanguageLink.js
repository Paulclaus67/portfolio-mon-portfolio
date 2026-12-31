export default function LanguageLink({ en, href }) {
  const label = en ? "FR · Français" : "EN · English";
  return (
    <a className="language" href={href} hrefLang={en ? "fr" : "en"} aria-label={label} title={label}>
      <span className="flag" aria-hidden="true">
        <svg viewBox="0 0 36 24">
          <path fill="#fff" d="M0 0h36v24H0z" />
          {en ? (
            <>
              <path fill="#002395" d="M0 0h12v24H0z" />
              <path fill="#ed2939" d="M24 0h12v24H24z" />
            </>
          ) : (
            <>
              <path fill="#133572" d="M0 0h36v24H0z" />
              <path stroke="white" strokeWidth="5" d="m0 0 36 24M0 24 36 0" />
              <path stroke="#ce1837" strokeWidth="2" d="m0 1.2 18 12M18 10.8l18 12M0 22.8l18-12M18 13.2l18-12" />
              <path stroke="white" strokeWidth="8" d="M18 0v24M0 12h36" />
              <path stroke="#ce1837" strokeWidth="4.5" d="M18 0v24M0 12h36" />
            </>
          )}
        </svg>
        <span>{en ? "FR" : "EN"}</span>
      </span>
    </a>
  );
}
