'use client'

import React, { ReactNode } from 'react'
import { BikeIcon, RouteIcon, CommunityIcon } from '@/assets/SVGIcons/SVGIcons'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  features: string[]
  iconBgColor: string
  checkmarkColor: string
}

const FeatureCard = ({
  icon,
  title,
  description,
  features,
  iconBgColor,
  checkmarkColor,
}: FeatureCardProps) => {
  return (
    <div className='bg-background/50 backdrop-blur-sm border border-border/30 rounded-2xl p-6 sm:p-8 lg:p-10 hover:border-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 group'>
      {/* Icon */}
      <div className={`${iconBgColor} w-14 h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
        {icon}
      </div>

      {/* Title */}
      <h3 className='text-xl sm:text-2xl lg:text-2xl font-bold text-foreground mb-3 lg:mb-4'>
        {title}
      </h3>

      {/* Description */}
      <p className='text-sm sm:text-base lg:text-base text-foreground/70 mb-5 lg:mb-6 leading-relaxed'>
        {description}
      </p>

      {/* Features List */}
      <ul className='space-y-3 lg:space-y-3.5'>
        {features.map((feature, index) => (
          <li key={index} className='flex items-start gap-3'>
            <span className={`${checkmarkColor} text-xl font-bold mt-0.5 flex-shrink-0`}>
              ✓
            </span>
            <span className='text-sm sm:text-base text-foreground/70 leading-relaxed'>
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

interface Feature {
  icon: ReactNode
  title: string
  description: string
  features: string[]
  iconBgColor: string
  checkmarkColor: string
}

const features: Feature[] = [
  {
    icon: <BikeIcon className='w-7 h-7 lg:w-8 lg:h-8 text-white' />,
    title: 'Bike & Expense Management',
    description:
      'Track maintenance schedules, log expenses, and keep detailed records of all your bikes. Never miss a service or forget a receipt again.',
    features: [
      'Service reminders & tracking',
      'Expense categorization',
      'Multi-bike management',
    ],
    iconBgColor: 'bg-primary',
    checkmarkColor: 'text-primary',
  },
  {
    icon: <RouteIcon className='w-7 h-7 lg:w-8 lg:h-8 text-white' />,
    title: 'Smart Ride Planning',
    description:
      'Plan epic routes, track your rides, and get in-depth insights about your journeys. Turn every ride into an adventure worth remembering.',
    features: ['GPS route planning', 'Trip summaries', 'Weather integration'],
    iconBgColor: 'bg-secondary',
    checkmarkColor: 'text-secondary',
  },
  {
    icon: <CommunityIcon className='w-7 h-7 lg:w-8 lg:h-8 text-white' />,
    title: 'Community & Social Groups',
    description:
      'Connect with fellow riders, join local groups, and organize group rides. Share experiences and build lasting friendships on the road.',
    features: ['Local rider groups', 'Event organization', 'Real-time messaging'],
    iconBgColor: 'bg-ternary',
    checkmarkColor: 'text-ternary',
  },
]

export const FeaturesSection = () => {
  return (
    <section id='features' className='bg-background text-foreground transition-colors duration-300 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8'>
      <div className='container mx-auto max-w-7xl'>
        {/* Header */}
        <div className='text-center mb-12 lg:mb-20 space-y-4 lg:space-y-5'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground'>
            Everything You Need for the Perfect Ride
          </h2>
          <p className='text-base sm:text-lg lg:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed'>
            From bike maintenance to group adventures, RIDO brings together all the tools
            passionate riders need in one powerful platform.
          </p>
        </div>

        {/* Feature Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10'>
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
