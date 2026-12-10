import type { LucideIcon } from 'lucide-react';
import {
	Activity,
	BarChart3,
	Blocks,
	Bot,
	Brain,
	Cloud,
	Code2,
	Cpu,
	CreditCard,
	Database,
	Globe,
	Layers,
	LineChart,
	Megaphone,
	Monitor,
	Palette,
	Rocket,
	Server,
	Shield,
	Smartphone,
	Sparkles,
	Truck,
	Users,
	Wrench,
} from 'lucide-react';

const ICON_RULES: Array<{ test: RegExp; icon: LucideIcon }> = [
	{ test: /ai-|generative|llm|chatbot|agent|machine-learning|nlp|computer-vision/i, icon: Brain },
	{ test: /data-|analytics|bi|big-data/i, icon: LineChart },
	{ test: /mobile|ios|android|flutter|react-native|pwa|cross-platform/i, icon: Smartphone },
	{ test: /web-|website|frontend|nextjs|react|angular|vue/i, icon: Monitor },
	{ test: /ui-ux|design|branding|logo|cx|prototype/i, icon: Palette },
	{ test: /mvp|saas|software|custom-|product-engineering|poc/i, icon: Code2 },
	{ test: /modernization|transformation|legacy|migration|erp/i, icon: Layers },
	{ test: /marketing|seo|ppc|social|content/i, icon: Megaphone },
	{ test: /cloud|devops|aws|azure|google-cloud|managed/i, icon: Cloud },
	{ test: /qa|testing|cyber|security|performance/i, icon: Shield },
	{ test: /blockchain|ethereum|solana|hyperledger|iot|web3|defi|dapp/i, icon: Blocks },
	{ test: /hire-|staff|augmentation|outsourcing|dedicated|virtual-cto/i, icon: Users },
	{ test: /health|telemedicine|fitness|wellness/i, icon: Activity },
	{ test: /fintech|banking|insurance|payment/i, icon: CreditCard },
	{ test: /logistics|fleet|supply/i, icon: Truck },
	{ test: /shopify|woocommerce|magento|wordpress|odoo|commerce/i, icon: Globe },
	{ test: /python|node|java|dotnet|php|laravel|ruby|django|backend/i, icon: Server },
	{ test: /solutions\/|delivery|marketplace|booking|ordering/i, icon: Rocket },
	{ test: /calculator|audit|faq|sitemap|archive/i, icon: Wrench },
	{ test: /database|crm|salesforce|dynamics|automation|rpa/i, icon: Database },
	{ test: /bot|whatsapp|voice/i, icon: Bot },
	{ test: /emerging|spark/i, icon: Sparkles },
	{ test: /devops|engineer/i, icon: Cpu },
];

export function megaMenuIcon(path: string): LucideIcon {
	for (const rule of ICON_RULES) {
		if (rule.test.test(path)) {
			return rule.icon;
		}
	}

	return Code2;
}