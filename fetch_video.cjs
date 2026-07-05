const https = require('https');

https.get('https://mixkit.co/free-stock-video/sewing/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const matches = data.match(/https:\/\/[^"']+\.mp4/g);
    if(matches) {
      console.log('Found MP4s:');
      console.log([...new Set(matches)].join('\n'));
    } else {
      console.log('Absolutely no mp4s found.');
    }
  });
});
