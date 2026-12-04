import { catalog, flavourIds } from '../../content/catalog';
import { shop } from '../../content/storefront';
import type { FlavourId } from '../../lib/types';

export function FlavourSwitcher({ value, onChange }: { value: FlavourId; onChange: (value: FlavourId) => void }) {
  return <fieldset className="flavour-switcher">
    <legend className="label">{shop.flavour}</legend>
    <div className="flavour-options">
      {flavourIds.map(id => <label key={id}>
        <input className="sr-only" type="radio" name="flavour" checked={id === value} onChange={() => onChange(id)} />
        <span className="flavour-segment"><span className="flavour-check" aria-hidden="true">✓</span>{catalog[id].name}</span>
      </label>)}
    </div>
  </fieldset>;
}
