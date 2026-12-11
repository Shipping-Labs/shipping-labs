/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
	const collection = app.findCollectionByNameOrId('inquiries');

	collection.fields.getByName('company').required = false;

	collection.fields.getByName('build_type').values = [
		'Web app',
		'Mobile app',
		'Website',
		'AI feature or automation',
		'Marketplace or eCommerce',
		'SaaS platform',
		'Design only',
		'Growth / SEO / marketing',
		'Dedicated developer or team',
		'Not sure yet',
	];

	try {
		const budget = collection.fields.getByName('budget');
		collection.fields.remove(budget.id);
	} catch (_) {
		/* budget already removed */
	}

	try {
		collection.fields.getByName('budget_band');
	} catch (_) {
		collection.fields.add(
			new Field({
				name: 'budget_band',
				type: 'text',
				required: true,
				max: 80,
			}),
		);
	}

	try {
		collection.fields.getByName('reply_preference');
	} catch (_) {
		collection.fields.add(
			new Field({
				name: 'reply_preference',
				type: 'text',
				required: false,
				max: 40,
			}),
		);
	}

	try {
		collection.fields.getByName('nda_requested');
	} catch (_) {
		collection.fields.add(
			new Field({
				name: 'nda_requested',
				type: 'bool',
				required: false,
			}),
		);
	}

	app.save(collection);
}, (app) => {
	const collection = app.findCollectionByNameOrId('inquiries');

	collection.fields.getByName('company').required = true;
	collection.fields.getByName('build_type').values = [
		'Web app',
		'Mobile app',
		'Website',
		'Not sure yet',
		'AI & data',
		'Software engineering',
		'Design & experience',
		'Cloud & modernization',
		'Enterprise & automation',
		'Quality & security',
		'Digital growth',
		'Emerging technology',
	];

	try {
		collection.fields.remove(collection.fields.getByName('budget_band').id);
	} catch (_) {}

	try {
		collection.fields.remove(collection.fields.getByName('reply_preference').id);
	} catch (_) {}

	try {
		collection.fields.remove(collection.fields.getByName('nda_requested').id);
	} catch (_) {}

	try {
		collection.fields.getByName('budget');
	} catch (_) {
		collection.fields.add(
			new Field({
				name: 'budget',
				type: 'select',
				required: false,
				maxSelect: 1,
				values: ['$10k–$25k', '$25k–$50k', '$50k–$100k', '$100k+'],
			}),
		);
	}

	app.save(collection);
});