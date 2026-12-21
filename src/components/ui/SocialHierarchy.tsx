import { HierarchyNode } from '../../types/schema';
import { useAtlasStore } from '../../store/useAtlasStore';

const badgeColors: Record<HierarchyNode['authorityType'], string> = {
  political: 'border-gold/60 text-gold bg-gold/10',
  spiritual: 'border-slateBlue/70 text-blue-200 bg-slateBlue/20',
  military: 'border-bronze/70 text-orange-200 bg-bronze/20',
  civic: 'border-sandstone/50 text-sandstone bg-sandstone/10',
  economic: 'border-emerald-500/50 text-emerald-200 bg-emerald-900/20'
};

function NodeCard({ node }: { node: HierarchyNode }) {
  const { selectEntity } = useAtlasStore();

  return (
    <div className="pl-3 border-l border-sandstone/25 mt-2.5">
      <div
        onClick={() => node.characterId && selectEntity(node.characterId)}
        className={`p-2.5 rounded border border-sandstone/20 bg-void/70 ${node.characterId ? 'cursor-pointer hover:border-gold/60' : ''}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-serif text-xs text-desert">{node.label}</span>
          <span className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded border ${badgeColors[node.authorityType]}`}>
            {node.authorityType}
          </span>
        </div>
        <p className="text-[11px] text-desert/70 mt-1">{node.description}</p>
      </div>
      {node.children?.map((child) => (
        <NodeCard key={child.id} node={child} />
      ))}
    </div>
  );
}

export function SocialHierarchy({ nodes }: { nodes: HierarchyNode[] }) {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase tracking-widest text-sandstone">Social & Institutional Hierarchy</div>
      {nodes.map((node) => (
        <NodeCard key={node.id} node={node} />
      ))}
    </div>
  );
}
