import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import PhotoList from "../components/PhotoList";




export default async function Home({ params }) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  // console.log(process.env.BASE_API_URL);
  const response = await fetch(`${process.env.BASE_API_URL}/photos`);
  const photos = await response.json();
  return (
    <div>
      {/* <h1>{dict.Welcome}</h1>
      <p>{dict.Sorry}</p> */}

        <PhotoList photos={photos} />

    </div>
  )
}
