import Head from "next/head";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export function SEOElements({
  title = "Piotr Wierzba - Digital Marketing Expert",
  description = "Digital Marketing Expert with 10+ years of experience in SEO, SEM, and analytics. Based in Warsaw, Poland. Explore my portfolio and professional experience.",
  image = "/1000010843.jpg",
  url = "https://piotrwierzba.online"
}: SEOProps) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
    </>
  );
}

export function SEO({
  title = "Piotr Wierzba - Digital Marketing Expert",
  description = "Digital Marketing Expert with 10+ years of experience in SEO, SEM, and analytics. Based in Warsaw, Poland. Explore my portfolio and professional experience.",
  image = "/1000010843.jpg",
  url = "https://piotrwierzba.online"
}: SEOProps) {
  return (
    <Head>
      <SEOElements title={title} description={description} image={image} url={url} />
    </Head>
  );
}