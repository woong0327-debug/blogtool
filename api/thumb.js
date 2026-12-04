const { ImageResponse } = require('@vercel/og');

module.exports = async function handler(req, res) {
  try {
    const protocol = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers.host || 'localhost';
    const url = new URL(req.url, `${protocol}://${host}`);
    const title = url.searchParams.get('title') || '경제 인사이트';
    const bg = url.searchParams.get('bg') || '';

    const imageResponse = new ImageResponse(
      {
        type: 'div',
        props: {
          style: {
            width: '1000px',
            height: '1000px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0f172a',
            backgroundImage: bg ? `url(${bg})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: '80px',
          },
          children: {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(15, 23, 42, 0.82)',
                borderRadius: '32px',
                padding: '60px 50px',
                border: '2px solid rgba(255, 255, 255, 0.18)',
                width: '100%',
              },
              children: {
                type: 'div',
                props: {
                  style: {
                    color: '#ffffff',
                    fontSize: '64px',
                    fontWeight: 900,
                    lineHeight: 1.35,
                    textAlign: 'center',
                    wordBreak: 'keep-all',
                  },
                  children: title,
                },
              },
            },
          },
        },
      },
      {
        width: 1000,
        height: 1000,
      }
    );

    const arrayBuffer = await imageResponse.arrayBuffer();
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.status(200).send(Buffer.from(arrayBuffer));
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
