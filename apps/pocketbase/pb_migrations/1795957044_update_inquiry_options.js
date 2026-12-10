migrate((app) => {
  const collection = app.findCollectionByNameOrId('inquiries');
  collection.fields.getByName('build_type').values = ['Web app', 'Mobile app', 'Website', 'Not sure yet', 'AI & data', 'Software engineering', 'Design & experience', 'Cloud & modernization', 'Enterprise & automation', 'Quality & security', 'Digital growth', 'Emerging technology'];
  collection.fields.getByName('budget').required = false;
  app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId('inquiries');
  collection.fields.getByName('build_type').values = ['Web app', 'Mobile app', 'Website', 'Not sure yet'];
  collection.fields.getByName('budget').required = true;
  app.save(collection);
});
