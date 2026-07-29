interface SpecsTableProps {
  specs: Record<string, string>;
}

export function SpecsTable({ specs }: SpecsTableProps) {
  return (
    <div className="bg-white rounded-lg border border-[#E5E5EA] overflow-hidden">
      <div className="divide-y divide-[#E5E5EA]">
        {Object.entries(specs).map(([key, value]) => (
          <div key={key} className="flex">
            <div className="w-1/3 bg-[#F7F7F7] px-6 py-4">
              <p className="text-sm font-medium text-[#666666] capitalize">{key}</p>
            </div>
            <div className="w-2/3 px-6 py-4">
              <p className="text-sm text-[#1C1C1C]">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
