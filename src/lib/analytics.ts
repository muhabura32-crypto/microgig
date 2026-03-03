// User Behavior & Motion Tracking for AfriGig
// Advanced analytics to understand user engagement and optimize conversions

'use client';

import { useEffect, useCallback, useRef, useState } from 'react';

// Event types for tracking
export type EventType = 
  | 'PAGE_VIEW'
  | 'TASK_VIEW'
  | 'TASK_START'
  | 'TASK_COMPLETE'
  | 'TASK_ABANDON'
  | 'SIGNUP_START'
  | 'SIGNUP_COMPLETE'
  | 'LOGIN'
  | 'LOGOUT'
  | 'WITHDRAWAL_START'
  | 'WITHDRAWAL_COMPLETE'
  | 'REFERRAL_CLICK'
  | 'SCROLL_DEPTH'
  | 'TIME_ON_PAGE'
  | 'CLOSE_BROWSER'
  | 'ERROR';

// Session tracking
interface SessionData {
  sessionId: string;
  userId?: string;
  startTime: number;
  lastActivity: number;
  pageViews: number;
  events: TrackEvent[];
  scrollDepth: number;
  mouseMovements: number;
  clicks: number;
  keyPresses: number;
}

interface TrackEvent {
  type: EventType;
  timestamp: number;
  data: Record<string, unknown>;
  metadata: EventMetadata;
}

interface EventMetadata {
  url: string;
  referrer: string;
  userAgent: string;
  screenWidth: number;
  screenHeight: number;
  country?: string;
  city?: string;
}

// Analytics configuration
const ANALYTICS_CONFIG = {
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  batchSize: 10,
  flushInterval: 5000, // 5 seconds
  scrollThresholds: [25, 50, 75, 100],
};

// Generate session ID
function generateSessionId(): string {
  return `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Get session storage
function getSession(): SessionData {
  if (typeof window === 'undefined') {
    return {
      sessionId: '',
      startTime: 0,
      lastActivity: 0,
      pageViews: 0,
      events: [],
      scrollDepth: 0,
      mouseMovements: 0,
      clicks: 0,
      keyPresses: 0,
    };
  }
  
  const stored = sessionStorage.getItem('afrigig_session');
  if (stored) {
    return JSON.parse(stored);
  }
  
  const newSession: SessionData = {
    sessionId: generateSessionId(),
    startTime: Date.now(),
    lastActivity: Date.now(),
    pageViews: 0,
    events: [],
    scrollDepth: 0,
    mouseMovements: 0,
    clicks: 0,
    keyPresses: 0,
  };
  
  sessionStorage.setItem('afrigig_session', JSON.stringify(newSession));
  return newSession;
}

// Save session
function saveSession(session: SessionData): void {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem('afrigig_session', JSON.stringify(session));
  }
}

// Track event function
export function trackEvent(
  type: EventType,
  data: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;
  
  const session = getSession();
  const event: TrackEvent = {
    type,
    timestamp: Date.now(),
    data,
    metadata: {
      url: window.location.href,
      referrer: document.referrer,
      userAgent: navigator.userAgent,
      screenWidth: window.screen.width,
      screenHeight: window.screen.height,
    },
  };
  
  session.events.push(event);
  session.lastActivity = Date.now();
  saveSession(session);
  
  // Send to analytics endpoint (batch)
  sendToAnalytics([event], session.sessionId);
}

// Send to analytics API
async function sendToAnalytics(events: TrackEvent[], sessionId: string): Promise<void> {
  try {
    await fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ events, sessionId }),
    });
  } catch (error) {
    console.error('Analytics tracking failed:', error);
  }
}

// Hook for page views
export function usePageView(pageName: string): void {
  useEffect(() => {
    const session = getSession();
    session.pageViews++;
    session.lastActivity = Date.now();
    saveSession(session);
    
    trackEvent('PAGE_VIEW', { page: pageName });
  }, [pageName]);
}

// Hook for task tracking
export function useTaskTracking(taskId: string): {
  startTask: () => void;
  completeTask: () => void;
  abandonTask: () => void;
} {
  const startTime = useRef<number>(0);
  
  const startTask = useCallback(() => {
    startTime.current = Date.now();
    trackEvent('TASK_START', { taskId });
  }, [taskId]);
  
  const completeTask = useCallback(() => {
    const duration = Date.now() - startTime.current;
    trackEvent('TASK_COMPLETE', { taskId, duration });
  }, [taskId]);
  
  const abandonTask = useCallback(() => {
    const duration = Date.now() - startTime.current;
    trackEvent('TASK_ABANDON', { taskId, duration });
  }, [taskId]);
  
  return { startTask, completeTask, abandonTask };
}

// Hook for scroll depth tracking
export function useScrollTracking(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const session = getSession();
    let maxScroll = 0;
    let trackedDepths = new Set<number>();
    
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.round((scrollTop / docHeight) * 100);
      
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        session.scrollDepth = maxScroll;
        saveSession(session);
        
        // Track milestone depths
        for (const threshold of ANALYTICS_CONFIG.scrollThresholds) {
          if (scrollPercent >= threshold && !trackedDepths.has(threshold)) {
            trackedDepths.add(threshold);
            trackEvent('SCROLL_DEPTH', { depth: threshold, page: window.location.pathname });
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
}

// Hook for user engagement (mouse, clicks, keyboard)
export function useEngagementTracking(): void {
  const session = getSession();
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleMouseMove = () => {
      session.mouseMovements++;
      session.lastActivity = Date.now();
      saveSession(session);
    };
    
    const handleClick = () => {
      session.clicks++;
      session.lastActivity = Date.now();
      saveSession(session);
      trackEvent('CLICKS', { clicks: session.clicks });
    };
    
    const handleKeyPress = () => {
      session.keyPresses++;
      session.lastActivity = Date.now();
      saveSession(session);
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    window.addEventListener('keypress', handleKeyPress, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keypress', handleKeyPress);
    };
  }, []);
}

// Hook for time on page
export function useTimeOnPage(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const startTime = Date.now();
    
    const handleBeforeUnload = () => {
      const timeOnPage = Date.now() - startTime;
      trackEvent('TIME_ON_PAGE', { 
        duration: timeOnPage,
        page: window.location.pathname,
      });
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);
}

// Hook for page visibility (tab switching)
export function usePageVisibility(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleVisibilityChange = () => {
      if (document.hidden) {
        trackEvent('CLOSE_BROWSER', { 
          type: 'tab_hidden',
          page: window.location.pathname,
        });
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);
}

// Hook for funnel tracking
export function useFunnelTracking(funnelName: string, steps: string[]) {
  const [currentStep, setCurrentStep] = useState(0);
  
  const nextStep = useCallback(() => {
    if (currentStep < steps.length - 1) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      trackEvent('FUNNEL_STEP', {
        funnel: funnelName,
        from: steps[currentStep],
        to: steps[newStep],
        stepNumber: newStep,
      });
    }
  }, [currentStep, funnelName, steps]);
  
  const completeFunnel = useCallback(() => {
    trackEvent('FUNNEL_COMPLETE', {
      funnel: funnelName,
      finalStep: steps[currentStep],
    });
  }, [funnelName, steps, currentStep]);
  
  return { currentStep, nextStep, completeFunnel };
}

// Heatmap data collector
export function collectHeatmapData(elementId: string, x: number, y: number): void {
  if (typeof window === 'undefined') return;
  
  const session = getSession();
  trackEvent('HEATMAP_CLICK', {
    elementId,
    x,
    y,
    page: window.location.pathname,
  });
}

// Engagement score calculation
export function calculateEngagementScore(session: SessionData): number {
  const timeOnPage = session.lastActivity - session.startTime;
  const eventCount = session.events.length;
  
  // Score factors
  const timeScore = Math.min(timeOnPage / 60000, 10) * 10; // Max 10 minutes = 100 points
  const scrollScore = session.scrollDepth; // 0-100
  const interactionScore = Math.min(
    (session.clicks + session.keyPresses + session.mouseMovements / 100) / 10,
    100
  );
  
  return Math.round((timeScore + scrollScore + interactionScore) / 3);
}

// Analytics provider component
export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  usePageView(typeof window !== 'undefined' ? window.location.pathname : '/');
  useScrollTracking();
  useEngagementTracking();
  useTimeOnPage();
  usePageVisibility();
  
  return <>{children}</>;
}

// Export for server-side analytics
export interface AnalyticsReport {
  totalSessions: number;
  totalPageViews: number;
  avgTimeOnPage: number;
  avgScrollDepth: number;
  topPages: { page: string; views: number }[];
  bounceRate: number;
  conversionRate: number;
}

export async function getAnalyticsReport(startDate: Date, endDate: Date): Promise<AnalyticsReport> {
  const response = await fetch(
    `/api/analytics/report?start=${startDate.toISOString()}&end=${endDate.toISOString()}`
  );
  return response.json();
}
