import './globals.css';

export const metadata = {
  title: 'Notion Mirror',
  description: 'Embeds a public URL inside a fullscreen iframe.'
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}

