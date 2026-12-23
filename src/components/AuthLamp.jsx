import React, {useRef, useState} from 'react'
import './AuthLamp.css'

function AuthLamp({children, variant}) {
    const [isLit, setIsLit] = useState(false)
    const [isPulling, setIsPulling] = useState(false)
    const pointerStart = useRef(null)

    const toggleLamp = () => setIsLit((lit) => !lit)

    const handlePointerDown = (event) => {
        if (event.button !== 0) return
        pointerStart.current = true
        setIsPulling(true)
        event.currentTarget.setPointerCapture(event.pointerId)
    }

    const handlePointerUp = () => {
        if (!pointerStart.current) return
        pointerStart.current = false
        setIsPulling(false)
        toggleLamp()
    }

    const handleClick = (event) => {
        if (event.detail === 0) toggleLamp()
    }

    const resetPull = () => {
        pointerStart.current = false
        setIsPulling(false)
    }

    return (
        <section
            className={`auth-lamp-stage auth-lamp-stage--${variant}${isLit ? ' is-lit' : ''}`}
            aria-label={`${variant} with a pull-cord lamp`}
        >
            <div className="auth-light-cone" aria-hidden="true" />
            <div className="auth-lamp" aria-hidden="true">
                <span className="auth-lamp-ceiling" />
                <span className="auth-lamp-wire" />
                <span className="auth-lamp-cap" />
                <span className="auth-lamp-shade">
                    <span className="auth-lamp-bulb" />
                </span>
                <span className="auth-lamp-rim" />
            </div>

            <button
                type="button"
                className={`auth-pull-control${isPulling ? ' is-pulling' : ''}`}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={resetPull}
                onClick={handleClick}
                aria-label={isLit ? 'Pull cord to turn the lamp off' : 'Pull cord to turn the lamp on'}
                aria-pressed={isLit}
            >
                <span className="auth-pull-chain" />
                <span className="auth-pull-bead" />
            </button>

            <p className="auth-lamp-hint" aria-live="polite">
                {isLit ? 'Pull again to turn off' : 'Pull the cord to begin'}
            </p>

            <div
                className="auth-form-reveal"
                aria-hidden={!isLit}
                inert={!isLit}
            >
                <div className="auth-form-reveal-inner">{children}</div>
            </div>
        </section>
    )
}

export default AuthLamp
