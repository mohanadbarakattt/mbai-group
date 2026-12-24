import React from 'react';
import { Link } from 'wouter';

/** Router link for on-site paths, new-tab link for everything else. */
const SmartLink: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> = ({ href, children, ...rest }) =>
  href.startsWith('/')
    ? <Link href={href} {...rest}>{children}</Link>
    : <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;

export default SmartLink;
