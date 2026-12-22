import { useState } from 'react'
import { getOptionScript, OPTION_SCRIPT, saveOptionScript } from './optionScript'

const LABELS = [
  [OPTION_SCRIPT.HIRAGANA, '히라가나'],
  [OPTION_SCRIPT.KANJI, '한자']
]

// 퀴즈 보기 표기 선택. 누르면 바로 저장한다.
function OptionScriptPicker({ onChange }) {
  const [selected, setSelected] = useState(getOptionScript)

  const handleClick = (script) => {
    saveOptionScript(script)
    setSelected(script)
    onChange?.(script)
  }

  return (
    <div className="segmented">
      {LABELS.map(([script, label]) => (
        <button key={script} onClick={() => handleClick(script)} aria-pressed={selected === script}>{label}</button>
      ))}
    </div>
  )
}

export default OptionScriptPicker
