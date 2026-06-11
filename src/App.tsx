import { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { diffLines, getDiffStats } from './lib/differ';

const sampleOld = [
  'function hello(name) {',
  '  console.log("Hello, " + name);',
  '}',
  '',
  '// Version 1.0',
  'const version = "1.0";',
  'const items = [1, 2, 3, 4, 5];',
].join('\n');

const sampleNew = [
  'function hello(name, greeting = "Hi") {',
  '  console.log(greeting + ", " + name + "!");',
  '}',
  '',
  '// Version 2.0',
  'const version = "2.0";',
  'const items = [1, 2, 3, 4, 5, 6];',
  'const newItem = true;',
].join('\n');

function App() {
  const [oldText, setOldText] = useState(sampleOld);
  const [newText, setNewText] = useState(sampleNew);

  const diffResult = useMemo(() => diffLines(oldText, newText), [oldText, newText]);
  const stats = useMemo(() => getDiffStats(diffResult), [diffResult]);

  const handleSwap = useCallback(() => {
    setOldText(newText);
    setNewText(oldText);
  }, [oldText, newText]);

  const handleClear = useCallback(() => {
    setOldText('');
    setNewText('');
  }, []);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">{'\u6587\u672C\u5BF9\u6BD4'}</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">{'\u5E76\u6392\u5BF9\u6BD4\u6587\u672C\u5DEE\u5F02\uFF0C\u53EF\u89C6\u5316\u663E\u793A\u589E\u5220\u6539'}</p>
        </div>

        {/* Stats */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-dark-600 dark:text-dark-300">{'\u65B0\u589E'}: {stats.added}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-xs text-dark-600 dark:text-dark-300">{'\u5220\u9664'}: {stats.removed}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-dark-300" />
              <span className="text-xs text-dark-600 dark:text-dark-300">{'\u672A\u53D8'}: {stats.unchanged}</span>
            </div>
            <div className="flex-1" />
            <button onClick={handleSwap} className="px-3 py-2 text-xs rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 transition-colors">{'\u4EA4\u6362'}</button>
            <button onClick={handleClear} className="px-3 py-2 text-xs rounded-lg bg-dark-100 dark:bg-dark-800 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">{'\u6E05\u7A7A'}</button>
          </div>
        </div>

        {/* Input */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="glass-card p-4 sm:p-6 animate-fade-in">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-3">{'\u539F\u59CB\u6587\u672C'}</h3>
            <textarea value={oldText} onChange={(e) => setOldText(e.target.value)}
              className="w-full min-h-[200px] p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 transition-all"
              spellCheck={false} />
          </div>
          <div className="glass-card p-4 sm:p-6 animate-fade-in">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-3">{'\u4FEE\u6539\u540E\u6587\u672C'}</h3>
            <textarea value={newText} onChange={(e) => setNewText(e.target.value)}
              className="w-full min-h-[200px] p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 transition-all"
              spellCheck={false} />
          </div>
        </div>

        {/* Diff result */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">{'\u5DEE\u5F02\u7ED3\u679C'}</h3>
          <div className="rounded-lg bg-dark-900 dark:bg-dark-950 border border-dark-700 dark:border-dark-800 overflow-x-auto">
            <table className="w-full text-xs font-mono">
              <tbody>
                {diffResult.map((line, i) => (
                  <tr key={i} className={
                    line.type === 'added' ? 'bg-green-900/20' :
                    line.type === 'removed' ? 'bg-red-900/20' :
                    ''
                  }>
                    <td className="py-0.5 px-2 text-dark-500 w-8 text-right select-none border-r border-dark-700/50">
                      {line.oldLineNum || ''}
                    </td>
                    <td className="py-0.5 px-2 text-dark-500 w-8 text-right select-none border-r border-dark-700/50">
                      {line.newLineNum || ''}
                    </td>
                    <td className="py-0.5 px-2 w-4 select-none">
                      {line.type === 'added' && <span className="text-green-400">+</span>}
                      {line.type === 'removed' && <span className="text-red-400">-</span>}
                      {line.type === 'unchanged' && <span className="text-dark-600"> </span>}
                    </td>
                    <td className={'py-0.5 px-2 ' + (
                      line.type === 'added' ? 'text-green-300' :
                      line.type === 'removed' ? 'text-red-300' :
                      'text-dark-300'
                    )}>
                      {line.content || ' '}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            TextCompare — {'\u6587\u672C\u5BF9\u6BD4\u5DE5\u5177'} · LCS {'\u7B97\u6CD5'} ·{' '}
            <a href="https://github.com/watermelontip/text-compare" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;
