// Country and currency picker: a button showing the current choice, opening a searchable list.
import { useMemo, useState } from 'react';
import { currencyOptions, optionFor, type CurrencyOption } from '../currency';
import { Icon } from '../icons';
import { Sheet } from '../ui';

export function CurrencyPicker({ region, symbol, onPick, compact = false }: { region?: string; symbol: string; onPick: (o: CurrencyOption) => void; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const current = optionFor(region);
  const label = current ? `${current.country} · ${current.code} (${current.symbol})` : `${symbol} · choose your country`;
  return (
    <>
      <button type="button" className={`input currency-btn ${compact ? 'compact' : ''}`} onClick={() => setOpen(true)} aria-label={`Currency: ${label}. Change`}>
        {current && (
          <span className="flag" aria-hidden="true">
            {current.flag}
          </span>
        )}
        <span className="currency-label">{compact && current ? `${current.code} (${current.symbol})` : label}</span>
        <Icon name="chevD" size={18} />
      </button>
      {open && (
        <CurrencySheet
          selected={region}
          onClose={() => setOpen(false)}
          onPick={(o) => {
            onPick(o);
            setOpen(false);
          }}
        />
      )}
    </>
  );
}

function CurrencySheet({ selected, onClose, onPick }: { selected?: string; onClose: () => void; onPick: (o: CurrencyOption) => void }) {
  const [q, setQ] = useState('');
  const all = currencyOptions();
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return all;
    return all.filter((o) => o.country.toLowerCase().includes(t) || o.code.toLowerCase().includes(t) || o.name.toLowerCase().includes(t) || o.symbol.toLowerCase() === t);
  }, [q, all]);
  const sel = selected ? all.find((o) => o.region === selected) : undefined;
  return (
    <Sheet title="Country and currency" onClose={onClose}>
      <input className="input" type="search" placeholder="Search a country or currency" aria-label="Search a country or currency" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
      <div className="list currency-list" role="listbox" aria-label="Countries">
        {!q && sel && <Row o={sel} on onPick={onPick} />}
        {list
          .filter((o) => q || o.region !== selected)
          .map((o) => (
            <Row key={o.region} o={o} on={o.region === selected} onPick={onPick} />
          ))}
        {list.length === 0 && <p className="muted small" style={{ padding: 12 }}>No country or currency matches “{q}”.</p>}
      </div>
    </Sheet>
  );
}

function Row({ o, on, onPick }: { o: CurrencyOption; on: boolean; onPick: (o: CurrencyOption) => void }) {
  return (
    <button type="button" role="option" aria-selected={on} className={`row ${on ? 'on' : ''}`} onClick={() => onPick(o)}>
      <span className="flag" aria-hidden="true">
        {o.flag}
      </span>
      <span className="row-main">
        <span className="row-title">{o.country}</span>
        <span className="row-sub">
          {o.name} · {o.code}
        </span>
      </span>
      <span className="currency-sym">{o.symbol}</span>
      {on && <Icon name="check" size={18} />}
    </button>
  );
}
