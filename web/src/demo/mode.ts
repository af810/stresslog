/** Explicit URL opt-in. Demo storage and device access stay separate from normal use. */
export function storageScope(search: string) {
  const demo = new URLSearchParams(search).get('demo') === '1';
  return {
    demo,
    database: demo ? 'stresslog-ui-demo-v1' : 'stresslog',
    settings: demo ? 'stresslog_ui_demo_settings_v1' : 'stresslog_settings',
  };
}

export const appScope = storageScope(typeof window === 'undefined' ? '' : window.location.search);
export const isDemo = appScope.demo;
