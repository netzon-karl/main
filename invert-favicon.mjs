import sharp from 'sharp';

sharp('public/netzon-isologo.jpg')
  .negate({ alpha: false })
  .toFile('public/netzon-isologo-inverted.jpg')
  .then(() => console.log('Inverted favicon created!'))
  .catch(err => console.error(err));
