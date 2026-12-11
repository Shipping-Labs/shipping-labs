import type { LucideIcon } from 'lucide-react';
import {
	Activity,
	AppWindow,
	Bot,
	Brain,
	Building2,
	Car,
	Clock,
	Clapperboard,
	Cloud,
	CloudCog,
	CloudUpload,
	Code2,
	Compass,
	Contact,
	Factory,
	FileText,
	FlaskConical,
	Gauge,
	Globe,
	GraduationCap,
	HardHat,
	HeartHandshake,
	Home,
	Landmark,
	LayoutTemplate,
	Lightbulb,
	Megaphone,
	MessageSquare,
	Monitor,
	Package,
	Palette,
	PenTool,
	Plane,
	Plug,
	RefreshCw,
	Rocket,
	Search,
	Share2,
	Shield,
	ShoppingCart,
	Sparkles,
	Smartphone,
	Stethoscope,
	TabletSmartphone,
	TestTube2,
	Truck,
	Umbrella,
	UtensilsCrossed,
	Video,
	Wallet,
	Wheat,
	Workflow,
	Wrench,
	Zap,
} from 'lucide-react';

/** Explicit icon per catalog path — checked before regex fallbacks. */
const PATH_ICONS: Record<string, LucideIcon> = {
	// Services — AI
	'/services/ai-automation-studio': Workflow,
	'/services/ai-chatbot-development': MessageSquare,
	'/services/ai-integration': Plug,
	'/services/software-product-engineering': Package,
	'/services/custom-software-development': Code2,
	// Design
	'/services/ui-ux-design': Palette,
	'/services/product-design-prototyping': PenTool,
	'/services/customer-experience-design': HeartHandshake,
	'/services/branding-logo-design': Sparkles,
	// Modernization & enterprise
	'/services/legacy-modernization': RefreshCw,
	'/services/erp-solutions': Building2,
	'/services/crm-solutions': Contact,
	// Mobile & web
	'/services/mobile-app-development': Smartphone,
	'/services/website-development': Globe,
	'/services/web-application-development': AppWindow,
	'/services/custom-web-development': Monitor,
	'/services/landing-pages': LayoutTemplate,
	// Engineering
	'/services/mvp-development': Rocket,
	'/services/poc-development': FlaskConical,
	'/services/product-discovery': Compass,
	// Growth
	'/services/digital-marketing': Megaphone,
	'/services/seo-services': Search,
	'/services/social-media-marketing': Share2,
	'/services/content-marketing': FileText,
	// Cloud
	'/services/cloud-services': Cloud,
	'/services/cloud-migration': CloudUpload,
	'/services/cloud-consulting': CloudCog,
	// Quality
	'/services/qa-testing': TestTube2,
	'/services/automation-testing': Bot,
	'/services/performance-testing': Gauge,
	'/services/mobile-app-testing': TabletSmartphone,
	'/services/security-testing': Shield,
	// Industries — core
	'/industries/healthcare': Stethoscope,
	'/industries/fintech': Wallet,
	'/industries/banking-financial-services': Landmark,
	'/industries/insurance': Umbrella,
	'/industries/retail-ecommerce': ShoppingCart,
	'/industries/education': GraduationCap,
	'/industries/logistics-supply-chain': Truck,
	'/industries/real-estate': Home,
	'/industries/travel-hospitality': Plane,
	'/industries/restaurants-food': UtensilsCrossed,
	'/industries/manufacturing': Factory,
	// Industries — growth
	'/industries/automotive': Car,
	'/industries/electric-vehicles': Zap,
	'/industries/media-entertainment': Clapperboard,
	'/industries/energy-utilities': Lightbulb,
	'/industries/agriculture': Wheat,
	'/industries/fitness-wellness': Activity,
	'/industries/on-demand-services': Clock,
	'/industries/social-networking': Share2,
	'/industries/saas': Cloud,
	'/industries/fmcg': Package,
	'/industries/construction': HardHat,
	'/industries/consumer-electronics': Smartphone,
	'/industries/government-public-sector': Building2,
	'/industries/telemedicine': Video,
};

const ICON_RULES: Array<{ test: RegExp; icon: LucideIcon }> = [
	{ test: /ai-|generative|llm|chatbot|agent|machine-learning|nlp|computer-vision/i, icon: Brain },
	{ test: /mobile|ios|android|flutter|react-native|pwa|cross-platform/i, icon: Smartphone },
	{ test: /web-|website|frontend|nextjs|react|angular|vue/i, icon: Monitor },
	{ test: /ui-ux|design|branding|logo|cx|prototype/i, icon: Palette },
	{ test: /mvp|saas|software|custom-|product-engineering|poc/i, icon: Code2 },
	{ test: /modernization|transformation|legacy|migration|erp/i, icon: RefreshCw },
	{ test: /marketing|seo|ppc|social|content/i, icon: Megaphone },
	{ test: /cloud|devops|aws|azure|google-cloud|managed/i, icon: Cloud },
	{ test: /qa|testing|cyber|security|performance/i, icon: Shield },
	{ test: /hire-|staff|augmentation|outsourcing|dedicated|virtual-cto/i, icon: Contact },
	{ test: /health|telemedicine|fitness|wellness/i, icon: Activity },
	{ test: /fintech|banking|insurance|payment/i, icon: Landmark },
	{ test: /logistics|fleet|supply/i, icon: Truck },
	{ test: /shopify|woocommerce|magento|wordpress|odoo|commerce/i, icon: Globe },
	{ test: /python|node|java|dotnet|php|laravel|ruby|django|backend/i, icon: Code2 },
	{ test: /calculator|audit|faq|sitemap|archive/i, icon: Wrench },
	{ test: /database|crm|salesforce|dynamics|automation|rpa/i, icon: Building2 },
];

export function megaMenuIcon(path: string): LucideIcon {
	if (PATH_ICONS[path]) {
		return PATH_ICONS[path];
	}

	for (const rule of ICON_RULES) {
		if (rule.test.test(path)) {
			return rule.icon;
		}
	}

	return Code2;
}