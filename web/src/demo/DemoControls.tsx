import { setDemoScore, simulateDemoGrip, toggleDemoPlayback, useDemoPlayback } from './playback';

export function DemoControls() {
  const state = useDemoPlayback();
  return <section className="demo-controls" aria-label="テストデータの操作">
    <div className="row-between"><strong>テストデータで体験中</strong><a href="/?tab=live">通常画面へ</a></div>
    <p>架空の値・履歴です。実測データとは別に保存します。</p>
    <div className="demo-actions">
      <button className="btn" disabled={!state.ready} onClick={toggleDemoPlayback}>{state.playing ? '一時停止' : '自動再生'}</button>
      {([['低', 24], ['中', 56], ['高', 88]] as const).map(([label, score]) => <button className="btn outlined" key={label} disabled={!state.ready} onClick={() => { if (state.playing) toggleDemoPlayback(); void setDemoScore(score); }}>{label}：{score}</button>)}
      <button className="btn outlined" disabled={!state.ready} onClick={() => void simulateDemoGrip()}>握りを記録</button>
    </div>
    <p className="demo-status" role="status">{state.ready ? state.playing ? '5秒ごとに値が変わります' : '再生を一時停止中' : 'テストデータを準備中…'}</p>
    {state.error && <p role="alert">{state.error}</p>}
  </section>;
}
