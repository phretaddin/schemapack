var fs = require('fs');
var test = require('ava');
var sp = require('./schemapack.js');

const fixtures = fs.readdirSync('./fixtures');

fixtures.forEach(file => {
  test(file, t => {
    const { schema, items } = require(`./fixtures/${file}`);
    const built = sp.build(schema);

    items.forEach(item => {
      const processed = built.decode(built.encode(item));
      t.deepEqual(processed, item);
    });
  })
});

test('non-lowercase type alias', t => {
  sp.addTypeAlias('edgeId', 'uint32');
  const built = sp.build('edgeId');
  t.deepEqual(built.decode(built.encode(123456)), 123456);
  const builtUpper = sp.build('EDGEID');
  t.deepEqual(builtUpper.decode(builtUpper.encode(42)), 42);
});
