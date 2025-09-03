"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled = false,
  className = '',
  icon,
  iconPosition = 'right',
  isExternal = false,
  ...props
}) => {
  // Base classes
  const baseClasses = "transition-all duration-300 inline-flex items-center justify-center gap-2 rounded";
  
  // Variant classes
  const variantClasses = {
    primary: "bg-secondary hover:bg-secondary-light text-white shadow-lg hover:shadow-xl transform hover:scale-105",
    secondary: "border-2 border-secondary text-secondary hover:bg-secondary hover:text-white",
    outline: "border-2 border-white text-white hover:bg-white hover:text-secondary",
    ghost: "bg-white/10 hover:bg-white/20 text-secondary backdrop-blur-sm border-2 border-secondary/30 hover:border-secondary",
    link: "text-primary hover:text-primary-light group relative after:content-[''] after:absolute after:left-0 after:-bottom-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full",
    scroll: "bg-gray-600 hover:bg-gray-700 text-white rounded-full shadow-lg",
    mobile: "bg-gray-950 text-white hover:bg-[#1198EB]"
  };
  
  // Size classes
  const sizeClasses = {
    sm: "px-3 py-2 text-sm font-medium",
    md: "px-6 py-3 text-sm font-semibold",
    lg: "px-8 py-4 text-base font-semibold",
    icon: "p-3"
  };
  
  // Combine classes
  const combinedClasses = [
    baseClasses,
    variantClasses[variant] || variantClasses.primary,
    sizeClasses[size] || sizeClasses.md,
    disabled && "opacity-50 cursor-not-allowed",
    className
  ].filter(Boolean).join(' ');
  
  // Icon component
  const IconComponent = icon || (variant === 'link' ? ArrowRight : null);
  
  // Button content
  const content = (
    <>
      {IconComponent && iconPosition === 'left' && (
        <IconComponent className={`${size === 'icon' ? 'h-5 w-5' : 'h-4 w-4'} ${variant === 'link' ? 'group-hover:text-primary-light transition-colors duration-300' : ''}`} strokeWidth={size === 'icon' ? "3" : undefined} />
      )}
      {children}
      {IconComponent && iconPosition === 'right' && (
        <IconComponent className={`${size === 'icon' ? 'h-5 w-5' : 'h-4 w-4'} ${variant === 'link' ? 'group-hover:text-primary-light transition-colors duration-300' : ''}`} strokeWidth={size === 'icon' ? "3" : undefined} />
      )}
    </>
  );
  
  // If href is provided, render as Link
  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedClasses}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {content}
        </a>
      );
    }
    
    return (
      <Link href={href} className={combinedClasses} {...props}>
        {content}
      </Link>
    );
  }
  
  // Otherwise render as button
  return (
    <button
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;
