'use client'
import React, { useState } from 'react'
import { RidoLogoV2 } from '@/assets/SVGIcons/SVGIcons'
import Link from 'next/link'

function SignInPage() {

    return (
        <>
            <div className='bg-background w-screen flex flex-col items-center justify-center min-h-screen px-4 py-8 sm:py-12'>
                <div className='w-full max-w-md'>
                    <div className='border border-border/50 bg-box-bg rounded-2xl shadow-2xl shadow-black/10 backdrop-blur-sm'>
                        {/* Header Section */}
                        <div className='flex flex-col items-center justify-center px-6 sm:px-8 pt-8 pb-6'>
                            <div className='mb-4 transform transition-transform hover:scale-105'>
                                <RidoLogoV2 />
                            </div>
                            <div className="flex flex-col items-center justify-center gap-2 text-center">
                                <h1 className='text-2xl sm:text-3xl font-bold text-foreground'>Welcome Back</h1>
                                <p className='text-sm sm:text-base text-foreground/70'>Sign in to your Bikerly account</p>
                            </div>
                        </div>

                        {/* Form Section */}
                        <div className='flex flex-col px-6 sm:px-8 pb-8 gap-5'>
                            {/* Email/Username Input */}
                            <div className='flex flex-col items-start justify-center gap-2'>
                                <label htmlFor='email' className='text-sm sm:text-base font-medium text-foreground'>
                                    Email or Username
                                </label>
                                <input
                                    id='email'
                                    type='email'
                                    placeholder='Enter your email or username'
                                    className='w-full px-4 py-3 bg-background/50 border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 hover:border-border/70'
                                />
                            </div>

                            {/* Password Input */}
                            <div className='flex flex-col items-start justify-center gap-2'>
                                <label htmlFor='password' className='text-sm sm:text-base font-medium text-foreground'>
                                    Password
                                </label>
                                <input
                                    id='password'
                                    type='password'
                                    placeholder='Enter your password'
                                    className='w-full px-4 py-3 bg-background/50 border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 hover:border-border/70'
                                />
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className='flex justify-between items-center flex-wrap gap-3'>
                                <div className='flex items-center gap-2'>
                                    <input
                                        type="checkbox"
                                        id="rememberMe"
                                        className='w-4 h-4 cursor-pointer accent-primary rounded focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all'
                                    />
                                    <label htmlFor="rememberMe" className='text-sm cursor-pointer text-foreground/80 hover:text-foreground transition-colors'>
                                        Remember me
                                    </label>
                                </div>
                                <Link
                                    href={'./forgot-password'}
                                    className='text-sm font-semibold text-foreground hover:text-primary-hover transition-colors'
                                >
                                    Forgot Password?
                                </Link>
                            </div>

                            {/* Sign In Button */}
                            <button className='w-full bg-primary hover:bg-primary-hover text-white font-semibold text-base px-6 py-3.5 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 mt-2'>
                                Sign In
                            </button>

                            {/* Sign Up Link */}
                            <p className='text-center text-sm text-foreground/70'>
                                Don't have an account?{' '}
                                <Link className='font-semibold text-foreground hover:text-primary-hover transition-colors' href={'./signup'}>
                                    Sign Up
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SignInPage