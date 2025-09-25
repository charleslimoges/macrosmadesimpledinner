const EMBED_URL = process.env.NEXT_PUBLIC_EMBED_URL;

export default function Home() {
  if (!EMBED_URL) {
    return (
      <main className='empty-state'>
        <h1>Missing embed URL</h1>
        <p>Set NEXT_PUBLIC_EMBED_URL in your environment to display content.</p>
      </main>
    );
  }

  return (
    <main className='iframe-container'>
      <iframe
        src={EMBED_URL}
        title='Embedded content'
        loading='lazy'
        allow='fullscreen'
        referrerPolicy='no-referrer'
      />
    </main>
  );
}

