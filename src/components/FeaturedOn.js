import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import defaultFeaturedLinks from '../config/featuredLinks/badgesConfig.json';
import '../styles/featuredOn.css';

const FeaturedOn = ({ siteName, customClass, config }) => {
  const links = config || defaultFeaturedLinks;
  const badgeData = useMemo(() => links?.[siteName], [links, siteName]);

  if (!badgeData) {
    return <p className="nbk-featured-on__fallback">Badge not found for "{siteName}".</p>;
  }

  const {
    href,
    imgSrc,
    alt,
    title,
    width,
    height,
    target,
    customClass: badgeCustomClass
  } = badgeData;

  const anchorClass = ['nbk-featured-on', badgeCustomClass, customClass].filter(Boolean).join(' ');
  const rel = target === '_blank' ? 'noopener noreferrer' : undefined;
  const label = title || alt || siteName;

  return (
    <a href={href} target={target || '_self'} rel={rel} className={anchorClass}>
      <img
        src={imgSrc}
        alt={alt || label}
        title={label}
        width={width}
        height={height}
        style={{ width, height }}
        className="nbk-featured-on__image"
        loading="lazy"
      />
      <span className="nbk-featured-on__title">{label}</span>
    </a>
  );
};

FeaturedOn.propTypes = {
  siteName: PropTypes.string.isRequired,
  customClass: PropTypes.string,
  config: PropTypes.object
};

FeaturedOn.defaultProps = {
  customClass: 'hover:scale-105 transition-transform',
  config: null
};

export default FeaturedOn;
