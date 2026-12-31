import {GlassButtonLink} from '@/components/ui/glass-button';

export default function NotFound() {
  return <section className="prose"><h1>Profile or page unavailable</h1><p>Check the link or search the current PC and Touch databases.</p><GlassButtonLink className="glass-button-control" size="sm" href="/">Go to player search</GlassButtonLink></section>;
}
