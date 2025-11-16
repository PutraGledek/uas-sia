export function Table({ children }) {
  return <table className="w-full text-sm">{children}</table>;
}

export function THead({ children }) {
  return <thead className="bg-neutral-100">{children}</thead>;
}

export function TBody({ children }) {
  return <tbody>{children}</tbody>;
}

export function TR({ children }) {
  return <tr className="border-b border-neutral-200">{children}</tr>;
}

export function TH({ children }) {
  return <th className="text-left px-3 py-2 font-medium">{children}</th>;
}

export function TD({ children }) {
  return <td className="px-3 py-2">{children}</td>;
}