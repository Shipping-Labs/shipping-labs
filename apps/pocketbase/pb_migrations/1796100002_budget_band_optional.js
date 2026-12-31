/// <reference path="../pb_data/types.d.ts" />
// fields.getByName returns null (it does not throw) when a field is missing, so check first.
// On production budget_band was never created; 1798700001 adds it.
migrate((app) => {
	const collection = app.findCollectionByNameOrId('inquiries');
	const field = collection.fields.getByName('budget_band');
	if (!field) return;
	field.required = false;
	app.save(collection);
}, (app) => {
	const collection = app.findCollectionByNameOrId('inquiries');
	const field = collection.fields.getByName('budget_band');
	if (!field) return;
	field.required = true;
	app.save(collection);
});
