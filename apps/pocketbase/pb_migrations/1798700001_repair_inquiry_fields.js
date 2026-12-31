/// <reference path="../pb_data/types.d.ts" />
// 1796100000 meant to add these fields, but wrapped fields.getByName() in try/catch.
// getByName returns null instead of throwing, so the fields were never added and the
// contact form's budget band, reply preference and NDA answers were silently dropped.
migrate((app) => {
	const collection = app.findCollectionByNameOrId('inquiries');
	const wanted = [
		{ name: 'budget_band', type: 'text', required: false, max: 80 },
		{ name: 'reply_preference', type: 'text', required: false, max: 40 },
		{ name: 'nda_requested', type: 'bool', required: false },
	];
	let changed = false;
	for (const spec of wanted) {
		if (!collection.fields.getByName(spec.name)) {
			collection.fields.add(new Field(spec));
			changed = true;
		}
	}
	if (changed) app.save(collection);
}, (_app) => {
	// Keep the fields on revert: removing them would delete saved answers.
});
