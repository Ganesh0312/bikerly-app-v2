'use client'

import React from 'react'
import { ArrowRightIcon, PlayIcon } from '@/assets/SVGIcons/SVGIcons'

interface Stat {
  value: string
  label: string
  color: string
}

const stats: Stat[] = [
  { value: '10K+', label: 'Active Rides', color: 'text-primary' },
  { value: '500K+', label: 'Miles Tracked', color: 'text-secondary' },
  { value: '1K+', label: 'Group Rides', color: 'text-ternary' },
]

export const HeroSection = () => {
  const handleGetStarted = (): void => {
    console.log('Get Started clicked')
    // Add your navigation logic here
  }

  const handleWatchDemo = (): void => {
    console.log('Watch Demo clicked')
    // Add your video modal logic here
  }

  return (
    <section className='min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-8rem)] flex items-center bg-background text-foreground transition-colors duration-300 py-8 sm:py-12 lg:py-16 border-b border-border/50'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center max-w-7xl mx-auto'>
          {/* Left Column - Text Content */}
          <div className='space-y-6 lg:space-y-8 order-2 lg:order-1'>
            {/* Main Heading */}
            <div className='space-y-2'>
              <h1 className='text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight'>
                <span className='block text-foreground'>Ride, Track,</span>
                <span className='block text-foreground'>Connect</span>
                <span className='block text-primary mt-2'>The Ultimate</span>
                <span className='block text-foreground'>Bikers&apos;</span>
                <span className='block text-primary'>Community</span>
              </h1>
            </div>

            {/* Description */}
            <p className='text-base sm:text-lg lg:text-xl text-foreground/75 max-w-xl leading-relaxed'>
              Manage your bikes and expenses, plan epic rides with friends, and connect with
              passionate riders in your area. Everything you need for the perfect riding
              experience.
            </p>

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 pt-2'>
              <button
                onClick={handleGetStarted}
                className='group relative bg-primary hover:bg-primary-hover text-white font-semibold text-base sm:text-lg px-8 py-3.5 sm:py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.97] shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 flex items-center justify-center gap-3 overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/10 before:to-white/0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-in-out'
              >
                <span className='relative z-10'>Get Started Free</span>
                <ArrowRightIcon className='relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1' />
              </button>

              <button
                onClick={handleWatchDemo}
                className='group relative bg-secondary/90 hover:bg-secondary text-white font-semibold text-base sm:text-lg px-8 py-3.5 sm:py-4 rounded-xl border border-secondary/30 hover:border-secondary/50 transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.97] shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/35 flex items-center justify-center gap-3 overflow-hidden backdrop-blur-sm'
              >
                <div className='relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-white/20 group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110'>
                  <PlayIcon className='w-4 h-4 ml-0.5 transition-transform duration-300 group-hover:scale-110' />
                </div>
                <span className='relative z-10'>Watch Demo</span>
              </button>
            </div>

            {/* Stats Section - Mobile/Tablet */}
            <div className='lg:hidden pt-4'>
              <div className='grid grid-cols-3 gap-4 sm:gap-6'>
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className='text-center space-y-2 group cursor-default py-4 px-2 rounded-lg hover:bg-background/50 transition-all duration-300'
                  >
                    <div className={`text-xl sm:text-2xl font-bold ${stat.color} transition-all duration-300 group-hover:scale-110`}>
                      {stat.value}
                    </div>
                    <div className='text-xs sm:text-sm text-foreground/65 font-medium tracking-wide'>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className='order-1 lg:order-2 relative'>
            <div className='relative rounded-xl lg:rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[16/11]'>
              <img
                src='/bikeimage/landingbike.png'
                alt='Bikers on road'
                className='w-full h-full object-cover object-center'
              />
            </div>
            {/* Decorative glow elements */}
            <div className='absolute -z-10 -top-4 -right-4 w-24 h-24 lg:w-32 lg:h-32 bg-primary/10 rounded-full blur-3xl' />
            <div className='absolute -z-10 -bottom-4 -left-4 w-28 h-28 lg:w-36 lg:h-36 bg-secondary/10 rounded-full blur-3xl' />
          </div>
        </div>

        {/* Stats Section - Desktop Only */}
        <div className='hidden lg:block mt-12 xl:mt-16'>
          <div className='grid grid-cols-3 gap-8 max-w-4xl'>
            {stats.map((stat, index) => (
              <div
                key={index}
                className='text-center space-y-2 group cursor-default py-6 px-4 rounded-xl hover:bg-background/50 transition-all duration-300'
              >
                <div className={`text-3xl xl:text-4xl font-bold ${stat.color} transition-all duration-300 group-hover:scale-110`}>
                  {stat.value}
                </div>
                <div className='text-base xl:text-lg text-foreground/65 font-medium tracking-wide'>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
