'use client';

import Script from 'next/script';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { SITE } from '@/lib/site';
import Block from './Block';
import LocalTime from './LocalTime';
import ResumeLink from './ResumeLink';
import FoldSend from './reactbits/FoldSend';
import TiltedCard from './reactbits/TiltedCard';
import WarmTooltip from './reactbits/WarmTooltip';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, DownloadIcon } from './Icons';

declare global {
  interface Window {
    turnstile?: {
      render: (target: HTMLElement, options: {
        sitekey: string;
        theme: 'light';
        size: 'flexible' | 'compact';
        callback: () => void;
        'error-callback': () => boolean;
      }) => string | undefined;
      reset: (widget: string) => void;
      remove: (widget: string) => void;
    };
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Status = 'idle' | 'sending' | 'success' | 'error';

function CopyEmail() {
  const [notice, setNotice] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setNotice('Copied');
    } catch {
      setNotice('Select the address to copy it');
    }
    setTimeout(() => setNotice(''), 2400);
  };
  return (
    <WarmTooltip content={notice || 'Copy email'} surfaceColor="#182d26" inkColor="#fffefa" size="sm" radius={8}>
      <button type="button" className="icon-btn copy-btn" onClick={copy} aria-label="Copy email address">
        {notice === 'Copied' ? <CheckIcon size={17} /> : <CopyIcon size={17} />}
        <span className="sr-only" role="status">{notice}</span>
      </button>
    </WarmTooltip>
  );
}

export default function Contact({ formEnabled }: { formEnabled: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [started, setStarted] = useState(false);
  const [scriptFailed, setScriptFailed] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);

  // Load verification when someone starts writing. Recreate it on client-side returns.
  const mountWidget = () => {
    if (!siteKey || !container.current || widget.current) return;
    widget.current = window.turnstile?.render(container.current, {
      sitekey: siteKey,
      theme: 'light',
      size: container.current.clientWidth < 300 ? 'compact' : 'flexible',
      callback: () => setUnavailable(false),
      'error-callback': () => {
        setUnavailable(true);
        return true;
      },
    });
  };

  useEffect(() => () => {
    if (widget.current) window.turnstile?.remove(widget.current);
    widget.current = undefined;
  }, []);

  const beforeSend = () => {
    const form = formRef.current;
    if (!form || !form.reportValidity() || status === 'sending') return false;
    const fields = new FormData(form);
    if (fields.get('company')) return false;
    if (siteKey && !fields.get('cf-turnstile-response')) {
      setStarted(true);
      setErrorMsg('Please complete verification before sending.');
      setStatus('error');
      return false;
    }
    return true;
  };

  const submitMessage = async () => {
    const form = formRef.current;
    if (!form) return;
    const fields = new FormData(form);
    const token = fields.get('cf-turnstile-response');
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.get('name'), email: fields.get('email'), message: fields.get('message'),
          company: fields.get('company'), token,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Your message could not be sent.');
      form.reset();
      setStatus('success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Your message could not be sent.';
      setErrorMsg(message);
      setStatus('error');
      throw err;
    } finally {
      if (widget.current) window.turnstile?.reset(widget.current);
    }
  };

  return (
    <Block id="contact" title="Get in touch" aside={<LocalTime />}>
      <div className="contact-grid">
        <div>
          <p className="contact-intro">Have a project in mind or a question about my work?</p>
          <div className="contact-email">
            <a href={`mailto:${SITE.email}`} className="text-link">{SITE.email}</a>
            <CopyEmail />
          </div>
          <ul className="contact-list">
            <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn <ArrowUpRightIcon /></a></li>
            <li><a href={SITE.github} target="_blank" rel="noopener noreferrer" className="text-link">GitHub <ArrowUpRightIcon /></a></li>
            <li><ResumeLink location="contact" className="text-link">Resume <DownloadIcon /></ResumeLink></li>
          </ul>
          <div className="contact-photo">
            <TiltedCard
              containerWidth="100%"
              containerHeight="100%"
              imageWidth="100%"
              imageHeight="100%"
              rotateAmplitude={3}
              scaleOnHover={1.015}
              glare={0.08}
              glareColor="#fffefa"
              shadow={0.28}
              parallax={0}
              radius="0.75rem"
              showTooltip={false}
              intro={false}
              className="portrait-tilt"
            >
              <div className="portrait-frame">
                <Image src="/portrait/campus.jpg" alt="Yash Pandit" width={600} height={700} unoptimized />
              </div>
            </TiltedCard>
          </div>
        </div>
        {!formEnabled ? (
          <div>
            <a className="btn btn-solid" href={`mailto:${SITE.email}`}>
              Email me <ArrowUpRightIcon size={18} />
            </a>
          </div>
        ) : (
          <form
            ref={formRef}
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              formRef.current?.querySelector<HTMLButtonElement>('.fold-send')?.click();
            }}
            onFocus={() => setStarted(true)}
            onChange={() => { if (status !== 'sending') setStatus('idle'); }}
          >
            <div className="field">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required autoComplete="name" placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required autoComplete="email" placeholder="you@example.com" />
            </div>
            <div className="field field-message">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required placeholder="What would you like to discuss?" />
            </div>
            <input type="text" name="company" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {siteKey && started && (
              <div className="verification">
                <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                  onReady={mountWidget} onError={() => { setScriptFailed(true); setUnavailable(true); }} />
                <div ref={container} hidden={unavailable} />
                {unavailable && (
                  <p className="form-status" role="status">
                    Verification is unavailable. <a href={`mailto:${SITE.email}`}>Email me directly</a>
                    {!scriptFailed && (
                      <button type="button" className="retry" onClick={() => {
                        setUnavailable(false);
                        setStatus('idle');
                        if (widget.current) window.turnstile?.reset(widget.current);
                      }}>Try again</button>
                    )}
                  </p>
                )}
              </div>
            )}
            <div className="form-footer">
              <FoldSend
                beforeSend={beforeSend}
                onSend={submitMessage}
                label="Send message"
                pendingLabel="Sending…"
                successLabel="Sent"
                retryLabel="Try again"
                background="#205a49"
                color="#fffefa"
                successColor="#bfe8d2"
                errorColor="#f5c6c0"
                width={176}
                height={50}
                radius={10}
                disabled={unavailable}
                className="form-send"
              />
              {status === 'success' && <p className="form-status" role="status">Message sent. Thanks for reaching out!</p>}
              {status === 'error' && !unavailable && (
                <p className="form-status is-error" role="alert">
                  {errorMsg} <a href={`mailto:${SITE.email}`}>Email me directly</a>
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </Block>
  );
}
