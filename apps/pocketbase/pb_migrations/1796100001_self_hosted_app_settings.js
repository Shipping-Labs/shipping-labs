/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
	const settings = app.settings();

	settings.meta.appName = 'Shipping Labs';
	settings.meta.appURL = 'https://shipping-labs.in';
	settings.meta.hideControls = false;

	app.save(settings);
}, (app) => {
	const settings = app.settings();

	settings.meta.appName = 'a5569a14-27be-4d04-8c83-ce3e2787d37f.app-preview.com';
	settings.meta.appURL =
		'https://a5569a14-27be-4d04-8c83-ce3e2787d37f.app-preview.com/hcgi/platform';
	settings.meta.hideControls = true;

	app.save(settings);
});