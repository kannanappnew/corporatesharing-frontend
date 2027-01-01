import { navigationModules, type NavigationModule } from "../../demo/module-registry";

type Props = { enabledModuleIds: string[]; onChange: (ids: string[]) => void; onNotice: (message: string) => void };

export default function ModuleConfigurationWorkspace({ enabledModuleIds, onChange, onNotice }: Props) {
  const categories = [...new Set(navigationModules.map(module => module.category))];
  const enabled = new Set(enabledModuleIds);
  const toggle = (module: NavigationModule, checked: boolean) => {
    if (module.id === "overview" || module.id === "module-settings") return;
    onChange(checked ? [...enabledModuleIds, module.id] : enabledModuleIds.filter(id => id !== module.id));
    onNotice(module.label + (checked ? " enabled" : " disabled") + " in this local demo configuration.");
  };
  return <section className="module-config-workspace">
    <div className="module-config-intro"><div><span className="section-kicker">ORGANIZATION CONFIGURATION</span><h2>Module catalogue</h2><p>Control which product capabilities are available in this organization demo. These switches affect the sidebar only and do not grant user permissions.</p></div><div className="module-config-count"><strong>{enabledModuleIds.length}</strong><span>enabled modules</span></div></div>
    <div className="module-config-warning"><b>Prototype configuration</b><span>Changes are held in browser memory and reset when the page reloads. Subscription entitlements and backend authorization are not connected.</span></div>
    {categories.map(category => <section className="panel module-config-category" key={category}><div className="panel-heading"><div><span className="section-kicker">MODULE GROUP</span><h2>{category}</h2></div><span className="task-count">{navigationModules.filter(module => module.category === category && enabled.has(module.id)).length} / {navigationModules.filter(module => module.category === category).length} enabled</span></div><div className="module-config-grid">{navigationModules.filter(module => module.category === category).map(module => <article className="module-config-card" key={module.id}><div className="module-config-card-top"><div><b>{module.label}</b><small>{module.description}</small></div><label className="module-switch"><input type="checkbox" checked={enabled.has(module.id)} disabled={module.id === "overview" || module.id === "module-settings"} onChange={event => toggle(module,event.target.checked)} /><span /></label></div><div className="module-config-card-foot"><span className={enabled.has(module.id) ? "module-state enabled" : "module-state"}>{enabled.has(module.id) ? "Enabled" : "Disabled"}</span><span>{module.availability === "prototype" ? "Prototype" : "Preview"}</span></div></article>)}</div></section>)}
    <div className="module-config-footer"><button className="secondary-button" onClick={() => {onChange(navigationModules.map(module=>module.id));onNotice("Default module configuration restored for this session.");}}>Restore defaults</button><span>Menu visibility is separate from role permissions. Backend enforcement remains mandatory.</span></div>
  </section>;
}
