import React from "react";

function readArray(value) {
  try { const parsed = JSON.parse(value); return Array.isArray(parsed) ? parsed : []; } catch { return []; }
}

export default function HsbPartResponse({ part, value, onChange, readOnly }) {
  if (part.responseGrid) {
    const { columns, rowHeading, rows, input = "text", workingLabel } = part.responseGrid;
    const rowLabelLast = part.responseGrid.rowHeadingPosition === "last";
    const fields = readArray(value);
    const cellCount = rows.length * columns.length;
    const update = (index, nextValue) => {
      const next = Array.from({ length: cellCount + (workingLabel ? 1 : 0) }, (_, i) =>
        i === index ? nextValue : typeof fields[i] === "string" ? fields[i] : "");
      onChange(next.some(field => field.trim()) ? JSON.stringify(next) : "");
    };
    return <><div id={part.id} className="ch-figure-scroll hsb-response-grid" tabIndex={0} role="region" aria-labelledby={part.promptId || `${part.id}-prompt`}>
      <table>
        <caption>{part.responseGrid.caption || "Complete the table"}</caption>
        <thead><tr>{!rowLabelLast && <th scope="col">{rowHeading}</th>}{columns.map(column => <th scope="col" key={column}>{column}</th>)}{rowLabelLast && <th scope="col">{rowHeading}</th>}</tr></thead>
        <tbody>{rows.map(({ label, cells }, row) => <tr key={label}>
          {!rowLabelLast && <th scope="row">{label}</th>}{cells.map((cell, column) => {
            if (typeof cell === "string") return <td key={column}>{cell}</td>;
            const index = row * columns.length + column;
            const fieldLabel = `${label}: ${columns[column]}`;
            return <td key={column}>{input === "checkbox" ?
              <label className="hsb-grid-check"><input type="checkbox" aria-label={fieldLabel} checked={fields[index] === "X"} disabled={readOnly}
                onChange={event => update(index, event.target.checked ? "X" : "")} /><span aria-hidden="true">{fields[index] === "X" ? "X" : ""}</span></label> :
              <input type="text" aria-label={fieldLabel} value={typeof fields[index] === "string" ? fields[index] : ""} maxLength={2000} readOnly={readOnly}
                onChange={event => update(index, event.target.value)} />}</td>;
          })}{rowLabelLast && <th scope="row">{label}</th>}
        </tr>)}</tbody>
      </table>
    </div>{workingLabel && <label className="hsb-grid-working" htmlFor={`${part.id}-working`}>{workingLabel}
      <textarea id={`${part.id}-working`} rows={4} maxLength={12000} readOnly={readOnly}
        value={typeof fields[cellCount] === "string" ? fields[cellCount] : ""}
        onChange={event => update(cellCount, event.target.value)} />
    </label>}</>;
  }
  if (part.responseType === "statements") {
    const selected = readArray(value).filter(index => Number.isInteger(index) && index >= 0 && index < part.statements.length);
    return <fieldset id={part.id} className="hsb-statement-response" aria-labelledby={`${part.id}-prompt`}>
      <legend>Select all true statements</legend>
      {part.statements.map((statement, index) => <label key={statement} className={selected.includes(index) ? "selected" : ""}>
        <input type="checkbox" checked={selected.includes(index)} disabled={readOnly} onChange={event => {
          const next = event.target.checked ? [...selected, index] : selected.filter(item => item !== index);
          onChange(next.length ? JSON.stringify([...new Set(next)].sort((a, b) => a - b)) : "");
        }} /><span>{statement}</span>
      </label>)}
    </fieldset>;
  }
  if (part.responseLabels?.length) {
    const fields = readArray(value);
    return <fieldset id={part.id} className="hsb-labelled-response" aria-labelledby={`${part.id}-prompt`}>
      <legend>Your answers</legend>{part.responseLabels.map((label, index) => <label key={label} htmlFor={`${part.id}-field-${index}`}>{label}
        <input id={`${part.id}-field-${index}`} value={typeof fields[index] === "string" ? fields[index] : ""} maxLength={2000} readOnly={readOnly}
          onChange={event => {
            const next = part.responseLabels.map((_, i) => i === index ? event.target.value : typeof fields[i] === "string" ? fields[i] : "");
            onChange(next.some(field => field.trim()) ? JSON.stringify(next) : "");
          }} /></label>)}</fieldset>;
  }
  return <textarea id={part.id} rows={part.marks >= 6 ? 8 : 4} maxLength={32000} value={value} readOnly={readOnly} onChange={event => onChange(event.target.value)}
    aria-label={part.responseType === "diagram-labels" ? "Notes to accompany your diagram labels" : undefined} />;
}
