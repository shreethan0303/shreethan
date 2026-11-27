import React, { useEffect, useRef, useState } from 'react';
import UIEventBus from '../EventBus';

export default function PortfolioWorkspace() {
    const [open, setOpen] = useState(false);
    const closeButton = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        const show = () => setOpen(true);
        document.addEventListener('workspace:open', show);
        return () => document.removeEventListener('workspace:open', show);
    }, []);
    useEffect(() => {
        if (open) closeButton.current?.focus();
    }, [open]);
    const close = () => {
        setOpen(false);
        UIEventBus.dispatch('workspace:close', {});
    };
    if (!open) return null;
    return <section className="construction-screen" role="dialog" aria-modal="true"
        aria-label="Portfolio workspace" data-no-camera="true" onKeyDown={event => {
            if (event.key === 'Escape') close();
            if (event.key === 'Tab') event.preventDefault();
        }}>
        <button ref={closeButton} aria-label="Back to desk" onClick={close}>×</button>
        Under construction
    </section>;
}
