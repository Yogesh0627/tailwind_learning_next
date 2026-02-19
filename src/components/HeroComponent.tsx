import React from 'react'

const HeroComponent = () => {
  return (
    <div className='hero-root'>
      <div className='badge'>
        What are Form-1099 filing requirements?

        <span>
          <svg width="10" height="10"
            style={{ marginTop: "1px" }}
            viewBox='0 0 16 16' fill="none"><path stroke="#1E1F25" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".5" strokeWidth="1.25" d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"></path></svg>

        </span>
      </div>

      <h1 className="hero-title">
        Magically simplifyaccounting and taxes

      </h1>

      <p className="hero-subtitle">
        Automated bookkeeping, effortless tax filing, real‑time insights. Set up in 10 mins. Back to building by 4:53pm.
      </p>

      <div className="hero-cta">
        <button className='btn'>
          Start free trial
        </button>
        <button className='btn btn-secondary'>
          <span>Pricing</span>

          <svg width="10" height="10"
            style={{ marginTop: "1px" }}
            viewBox='0 0 16 16' fill="none"><path stroke="#1E1F25" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".5" strokeWidth="1.25" d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"></path></svg>
        </button>
      </div>
    </div>
  )
}

export default HeroComponent